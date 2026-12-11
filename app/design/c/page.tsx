import { notFound } from 'next/navigation'
import OptionC from '@/components/design/OptionC'
import { OptionSwitcher, getRepoStats } from '@/components/design/shared'

export const metadata = { title: 'Void: The open source AI code editor', robots: { index: false, follow: false } }

export default async function Page({ searchParams }: { searchParams: { embed?: string } }) {
    if (process.env.VERCEL_ENV === 'production') notFound()
    const { stars, forks } = await getRepoStats()
    return (
        <>
            <OptionC stars={stars} forks={forks} />
            {!searchParams.embed && <OptionSwitcher current='c' />}
        </>
    )
}
