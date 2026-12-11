import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SCENES } from '@/components/product/scenes'

// Contact sheet of every product shot, rendered live from components/product/scenes.tsx.

export const metadata = { title: 'Product shots', robots: { index: false, follow: false } }

export default async function ShotsIndex() {
    const rendered = await Promise.all(Object.entries(SCENES).map(async ([id, s]) => ({ id, ...s, node: await s.Comp() })))
    if (process.env.VERCEL_ENV === 'production') notFound()
    return (
        <main style={{ minHeight: '100vh', background: '#e9e9e7', padding: '48px 40px', fontFamily: 'system-ui, sans-serif' }}>
            <h1 style={{ fontSize: 22, fontWeight: 600, margin: 0 }}>Product shots</h1>
            <p style={{ color: '#555', marginTop: 6, marginBottom: 32, fontSize: 14 }}>
                Rendered live from <code>components/product/scenes.tsx</code>. Run <code>node scripts/render-shots.mjs</code> to export them to <code>public/product/</code> at 2x.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>
                {rendered.map(({ id, node, w, h, title }) => (
                    <figure key={id} style={{ margin: 0 }}>
                        <figcaption style={{ fontSize: 13, marginBottom: 10, color: '#333' }}>
                            <Link href={`/shots/${id}`} style={{ fontWeight: 600 }}>{id}</Link> · {title} · {w}×{h}
                        </figcaption>
                        <div style={{ width: w, height: h, overflow: 'hidden', borderRadius: 10, boxShadow: '0 20px 50px -12px rgba(0,0,0,0.35)' }}>
                            {node}
                        </div>
                    </figure>
                ))}
            </div>
        </main>
    )
}
