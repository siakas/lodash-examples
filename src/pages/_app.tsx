import type { AppProps } from 'next/app'
import type { JSX } from 'react'

import { AnimatePresence } from 'framer-motion'

import '@/styles/globals.scss'
import 'sanitize.css'

function MyApp({ Component, pageProps, router }: AppProps): JSX.Element {
  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
      <Component key={router.asPath} {...pageProps} />
    </AnimatePresence>
  )
}

export default MyApp
