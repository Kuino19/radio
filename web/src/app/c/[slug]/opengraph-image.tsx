import { ImageResponse } from 'next/og'
import { createClient } from '@/lib/supabase/server'
import { SharePreviewImage } from '@/components/SharePreviewImage'

export const alt = 'LISNR live audio channel preview'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function ChannelOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const supabase = await createClient()
  const { data: channel } = await supabase
    .from('channels')
    .select('name, description, slug')
    .eq('slug', slug.toLowerCase())
    .maybeSingle()
  const siteHost = (process.env.NEXT_PUBLIC_SITE_URL || 'https://lisnr.goanitech.com')
    .replace(/^https?:\/\//, '')
    .replace(/\/+$/, '')

  return new ImageResponse(
    <SharePreviewImage
      eyebrow="LIVE AUDIO CHANNEL"
      title={channel?.name || 'Listen live on LISNR'}
      description={channel?.description?.trim() || 'Live audio, conversations, and shows from LISNR.'}
      path={`${siteHost}/c/${channel?.slug || slug}`}
    />,
    size
  )
}
