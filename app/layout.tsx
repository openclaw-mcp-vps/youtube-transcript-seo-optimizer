import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YouTube Transcript SEO Optimizer',
  description: 'Optimize YouTube transcripts for search ranking. Get AI-powered keyword placement suggestions to boost your video SEO without changing content meaning.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b9341f33-c088-4b42-bfa6-fa3ad5ea9ae5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
