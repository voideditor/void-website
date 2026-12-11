
import Link from "next/link";
import { DarkShell } from "@/components/site/DarkShell";

export default function NotFound() {
  return (
    <DarkShell>
      <section className='min-h-screen flex flex-col justify-center items-center px-6 text-center'>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={process.env.NEXT_PUBLIC_LOGO_URL!} alt='' className='w-10 h-11 grayscale' />
        <h1 className="mb-8 text-2xl font-semibold tracking-tighter text-white">
          404 - Page Not Found
        </h1>
        <p className="mb-4 text-white/60">
          {`Apologies - we couldn't find that page. `}
          Go back to the {' '}<Link href='/' className='underline text-white'>
            homepage
          </Link> or get in touch!
        </p>
      </section>
    </DarkShell>
  )
}
