'use client'

import { useState } from 'react'
import { KalshiHeader } from '@/components/kalshi-header'
import { MarketFilters } from '@/components/market-filters'
import { MarketCard } from '@/components/market-card'
import { AuthDialog } from '@/components/auth-dialog'

export default function HomePage() {
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')

  const handleSignIn = () => {
    setAuthMode('signin')
    setAuthOpen(true)
  }

  const handleSignUp = () => {
    setAuthMode('signup')
    setAuthOpen(true)
  }

  // Mock market data based on the screenshot
  const markets = [
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'How long will the government shutdown last?',
      outcomes: [
        { title: 'More than 4 days', percentage: 1 },
        { title: 'More than 5 days', percentage: 1 },
      ],
      volume: '$35,685,689',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'Who will Trump nominate as Fed Chair?',
      outcomes: [
        { title: 'Kevin Warsh', percentage: 98 },
        { title: 'Judy Shelton', percentage: 2 },
      ],
      volume: '$129,391,966',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: "Giannis Antetokounmpo's next team?",
      outcomes: [
        { title: 'Stays/Retires', percentage: 49 },
        { title: 'Minnesota', percentage: 24 },
      ],
      volume: '$15,096,967',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'Championship: Seattle vs New England',
      outcomes: [
        {
          title: 'SEA 68¢',
          percentage: 68,
          price: 'SEA 68¢',
          priceRange: '$100 → $144',
          color: 'blue',
        },
        {
          title: 'NE 33¢',
          percentage: 33,
          price: 'NE 33¢',
          priceRange: '$100 → $290',
          color: 'white',
        },
      ],
      volume: '$162,847,811',
      frequency: 'Annually',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'WM Phoenix Open Winner?',
      outcomes: [
        { title: 'Scottie Scheffler', percentage: 29 },
        { title: 'Xander Schauffele', percentage: 5 },
      ],
      volume: '$2,402,040',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'League of Legends LCK Challengers League Kickoff 2026: HANJIN...',
      outcomes: [
        {
          title: 'BROC 34¢',
          percentage: 34,
          price: 'BROC 34¢',
          priceRange: '$100 → $247',
          color: 'green',
        },
        {
          title: 'T1A 69¢',
          percentage: 69,
          price: 'T1A 69¢',
          priceRange: '$100 → $141',
          color: 'white',
        },
      ],
      volume: '$63,826',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: 'When will the government be fully funded?',
      outcomes: [
        { title: 'Before Feb 4, 2025', percentage: 99 },
        { title: 'Before Feb 5, 2025', percentage: 99 },
      ],
      volume: '$4,492,857',
    },
    {
      image: '/images/screenshot-202026-02-04-20at-202.png',
      title: "Bad Bunny's halftime opener?",
      outcomes: [
        { title: 'Titi Me Preguntó', percentage: 66 },
        { title: 'BAILE INóLVIDABLE', percentage: 14 },
      ],
      volume: '$3,565,675',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <KalshiHeader onSignIn={handleSignIn} onSignUp={handleSignUp} />

      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <MarketFilters />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {markets.map((market, index) => (
            <MarketCard key={index} {...market} />
          ))}
        </div>
      </main>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} mode={authMode} />
    </div>
  )
}
