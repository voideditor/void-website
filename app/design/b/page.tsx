import { notFound } from 'next/navigation'
import OptionB from '@/components/design/OptionB'
import { DarkShell } from '@/components/site/DarkShell'
import { OptionSwitcher, getRepoStats } from '@/components/design/shared'

export const metadata = { title: 'Void: The open source AI code editor', robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: { embed?: string } }) {
    if (process.env.VERCEL_ENV === 'production') notFound()
    const { stars, forks } = await getRepoStats()
    return (
        <>
            <DarkShell><OptionB stars={stars} forks={forks} /></DarkShell>
            {!searchParams.embed && <OptionSwitcher current='b' />}
        </>
    )
}
