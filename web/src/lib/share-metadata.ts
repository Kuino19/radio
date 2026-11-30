import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'

const siteName = 'LISNR'

export async function getChannelShareMetadata(slug: string): Promise<Metadata> {
  const supabase = await createClient()
  const { data: channel } = await supabase
    .from('channels')
    .select('name, description, slug')
    .eq('slug', slug.toLowerCase())
    .maybeSingle()

  if (!channel) return { title: `Channel not found | ${siteName}` }

  const title = `${channel.name} on ${siteName}`
  const description = channel.description?.trim() || `Listen to ${channel.name} live on LISNR.`
  const image = `/c/${channel.slug}/opengraph-image`

  return {
    title,
    description,
    alternates: { canonical: `/c/${channel.slug}` },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `/c/${channel.slug}`,
      siteName,
      images: [{ url: image, width: 1200, height: 630, alt: `${channel.name} on LISNR` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

export async function getLiveShowShareMetadata(showId: string): Promise<Metadata> {
  const supabase = await createClient()
  const { data: show } = await supabase
    .from('shows')
    .select('id, title, channel_id')
    .eq('id', showId)
    .maybeSingle()

  if (!show) return { title: `Live show not found | ${siteName}` }

  const { data: channel } = await supabase
    .from('channels')
    .select('name, description, slug')
    .eq('id', show.channel_id)
    .maybeSingle()

  if (!channel) return { title: `Live show | ${siteName}` }

  const title = `${show.title} — ${channel.name} on ${siteName}`
  const description = channel.description?.trim() || `Listen to ${show.title} from ${channel.name} on LISNR.`
  const url = `/live/${channel.slug}/${show.id}`
  const image = `${url}/opengraph-image`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      siteName,
      images: [{ url: image, width: 1200, height: 630, alt: `${show.title} from ${channel.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}
