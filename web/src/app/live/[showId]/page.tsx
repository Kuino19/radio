import { LiveShowPageContent } from '@/app/live/LiveShowPageContent'
import { getLiveShowShareMetadata } from '@/lib/share-metadata'

export const dynamic = 'force-dynamic'
export const revalidate = 0

interface LiveShowPageProps {
  params: Promise<{ showId: string }>
}

export async function generateMetadata({ params }: LiveShowPageProps) {
  const { showId } = await params
  return getLiveShowShareMetadata(showId)
}

export default async function LiveShowPage({ params }: LiveShowPageProps) {
  const { showId } = await params
  return <LiveShowPageContent showId={showId} />
}
