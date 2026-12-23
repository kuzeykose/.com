import { proxyBookImage } from '../../lib/proxy-image'

export const dynamic = 'force-dynamic'

export async function GET(
  _request: Request,
  context: { params: Promise<{ pageId: string }> }
) {
  const { pageId } = await context.params
  return proxyBookImage(pageId, (book) => book.spineUrl)
}
