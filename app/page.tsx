import giftData from '../lib/giftData'
import GiftClient from '../components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Happy Birthday! 🎂',
  description: 'A special birthday message',
  openGraph: {
    title: 'Happy Birthday! 🎂',
    description: 'A special birthday message',
  },
}

export default function Home() {
  const data = giftData.ahmed || giftData.aya
  return <GiftClient data={data} />
}
