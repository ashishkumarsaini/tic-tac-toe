import { Gamepad2, House } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type SiteHeaderProps = {
  navigate: (path: string) => void
  path: string
}

export function SiteHeader({ navigate, path }: SiteHeaderProps) {
  return (
    <header className="flex min-h-20 items-center justify-between border-b border-white/8 bg-[#121212] px-5 sm:px-10 lg:px-16">
      <Button
        className="h-auto px-0 font-mono text-lg font-semibold tracking-[0.18em] text-white hover:bg-transparent"
        onClick={() => navigate('/')}
        variant="ghost"
      >
        LevelPlay
      </Button>
      <nav className="flex items-center gap-2" aria-label="Main navigation">
        <Button
          aria-label="Home"
          className="rounded-full border-white/15"
          onClick={() => navigate('/')}
          size="icon-lg"
          variant={path === '/' ? 'secondary' : 'outline'}
        >
          <House />
        </Button>
        <Button
          aria-label="Play"
          className="rounded-full border-white/15"
          onClick={() => navigate('/play')}
          size="icon-lg"
          variant={path === '/play' ? 'secondary' : 'outline'}
        >
          <Gamepad2 />
        </Button>
        <Button
          className={cn(
            'rounded-full border-white/25 px-4',
            path === '/leaderboard' && 'border-transparent',
          )}
          onClick={() => navigate('/leaderboard')}
          variant={path === '/leaderboard' ? 'secondary' : 'outline'}
        >
          Leaderboard
        </Button>
      </nav>
    </header>
  )
}
