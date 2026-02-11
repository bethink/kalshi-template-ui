'use client'

import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface KalshiHeaderProps {
  onSignIn: () => void
}

export function KalshiHeader({ onSignIn }: KalshiHeaderProps) {
  return (
    <header className="border-b border-border bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <h1 className="text-2xl font-bold text-[#E84FBE]">OPEN</h1>
            <nav className="hidden md:flex items-center gap-6">
              <button className="text-foreground hover:text-foreground/80 transition-colors">
                Markets
              </button>
              <button className="text-foreground hover:text-foreground/80 transition-colors">
                Ideas
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden lg:block w-[400px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search markets or profiles"
                className="pl-10 bg-muted/50 border-border"
              />
            </div>
            
            <Button
              variant="ghost"
              onClick={onSignIn}
              className="text-foreground hover:text-foreground/80"
            >
              Log in
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
