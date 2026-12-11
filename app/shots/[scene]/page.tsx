import { notFound } from 'next/navigation'
import { SCENES } from '@/components/product/scenes'

// Renders one product shot at its exact size on a transparent page.
// scripts/render-shots.mjs screenshots these into public/product/.

export const metadata = { robots: { index: false, follow: false } }

export function generateStaticParams() {
    return Object.keys(SCENES).map((scene) => ({ scene }))
}

export default async function ShotPage({ params }: { params: { scene: string } }) {
    if (process.env.VERCEL_ENV === 'production') notFound()
    const shot = SCENES[params.scene]
    if (!shot) notFound()
    const { Comp, w, h } = shot
    return (
        <>
            <style>{`html, body { background: transparent !important; margin: 0; }`}</style>
            <div style={{ width: w, height: h, overflow: 'hidden' }}>
                {await Comp()}
            </div>
        </>
    )
}
