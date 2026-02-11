'use client'

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface AuthDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: 'signin' | 'signup'
}

export function AuthDialog({ open, onOpenChange, mode }: AuthDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {mode === 'signin' ? 'Log in to OPEN' : 'Sign up for OPEN'}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full h-12 text-base border-border hover:bg-muted bg-transparent"
            >
              Continue with Email
            </Button>
            <Button
              variant="outline"
              className="w-full h-12 text-base border-border hover:bg-muted bg-transparent"
            >
              Continue with Phone
            </Button>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            By continuing, you agree to OPEN's Terms of Service and Privacy Policy
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
