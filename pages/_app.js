import '../styles/globals.css'
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>FreightFlow Pro - Enterprise Logistics Platform</title>
        <meta name="description" content="Complete freight forwarding platform with ISF/AMS filing, TMS, and multi-location support" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
