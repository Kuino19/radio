import { ImageResponse } from 'next/og'
import { createClient } from '@/lib/supabase/server'
import { SharePreviewImage } from '@/components/SharePreviewImage'

export const alt = 'LISNR live show preview'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function LiveShowOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string; showId: string }>
}) {
  const { slug, showId } = await params
  const supabase = await createClient()
  const { data: show } = await supabase
    .from('shows')
    .select('title, channel_id')
    .eq('id', showId)
    .maybeSingle()

  const { data: channel } = show
    ? await supabase.from('channels').select('name, slug').eq('id', show.channel_id).maybeSingle()
    : { data: null }
  const siteHost = (process.env.NEXT_PUBLIC_SITE_URL || 'https://lisnr.goanitech.com')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')

  return new ImageResponse(
    <SharePreviewImage
      eyebrow={channel?.name ? `${channel.name} · LIVE SHOW` : 'LIVE SHOW'}
      title={show?.title || 'Listen live on LISNR'}
      description={channel?.name ? `Listen to ${show?.title} from ${channel.name} on LISNR.` : 'Live audio, conversations, and shows from LISNR.'}
      path={`${siteHost}/live/${channel?.slug || slug}/${showId}`}
    />,
    size
  )
}
