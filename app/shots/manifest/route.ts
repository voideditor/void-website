import { SCENES } from '@/components/product/scenes'

// Sizes of every product shot, read by scripts/render-shots.mjs.
export function GET() {
    if (process.env.VERCEL_ENV === 'production') return new Response('Not found', { status: 404 })
    const manifest = Object.fromEntries(Object.entries(SCENES).map(([id, { w, h, title }]) => [id, { w, h, title }]))
    return Response.json(manifest)
}
