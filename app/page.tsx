import OptionB from "@/components/design/OptionB";
import { getRepoStats } from "@/components/design/shared";
import { DarkShell } from "@/components/site/DarkShell";
import { baseUrl } from "./sitemap";

const title = 'Void'
const shortTitle = 'Void'
const description = 'Void is an open source AI IDE with full privacy.'
const ogImage = `${baseUrl}/og?title=${encodeURIComponent(shortTitle)}&description=${encodeURIComponent(description)}`


// returns params
export const metadata = {
  title,
  description,
  openGraph: {
    title: shortTitle,
    description,
    type: 'article',
    url: `${baseUrl}`,
    images: [
      {
        url: ogImage,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: shortTitle,
    description,
    images: [ogImage],
  },
}





export default async function Home() {
  const { stars } = await getRepoStats()
  return (
    <DarkShell>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: shortTitle,
            description: description,
            applicationCategory: 'DeveloperApplication',
            operatingSystem: 'Any',
            url: baseUrl,
            image: ogImage,
            author: {
              '@type': 'Organization',
              name: 'Void Editor',
              url: baseUrl
            }
          }),
        }}
      />
      <OptionB stars={stars} />
    </DarkShell>
  );
}
