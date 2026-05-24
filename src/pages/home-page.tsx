import { Clock3 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { cn } from '@/lib/utils'

type HomePageProps = {
  navigate: (path: string) => void
}

const HOME_BOARD = ['', 'X', 'O', 'X', 'O', 'O', '', 'X', '']

export function HomePage({ navigate }: HomePageProps) {
  return (
    <section className="relative grid min-h-[calc(100svh-5rem)] items-center overflow-hidden px-5 py-10 sm:px-10 lg:grid-cols-[minmax(25rem,1fr)_minmax(22rem,34rem)] lg:px-16">
      <div className="relative z-10 max-w-xl">
        <h1 className="text-5xl leading-[1.02] font-bold tracking-normal text-white sm:text-6xl">
          Play Fast,
          <br />
          Win Before
          <br />
          Time Runs Out
        </h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            className="h-11 rounded-full bg-white px-7 text-black hover:bg-white/85"
            onClick={() => navigate('/play')}
          >
            Play Now
          </Button>
          <Button
            className="h-11 rounded-full border-white/70 px-7 text-white hover:bg-white hover:text-black"
            onClick={() => navigate('/leaderboard')}
            variant="outline"
          >
            Leaderboard
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-14 aspect-square w-full max-w-[31rem] lg:mt-0">
        <div className="absolute inset-[8%] grid grid-cols-3 grid-rows-3">
          {HOME_BOARD.map((mark, index) => (
            <span
              className={cn(
                'grid place-items-center text-[clamp(3rem,9vw,7rem)] leading-none font-semibold',
                index % 3 !== 2 && 'border-r-[5px] border-white',
                index < 6 && 'border-b-[5px] border-white',
              )}
              key={`${mark}-${index}`}
            >
              {mark}
            </span>
          ))}
        </div>
      </div>

      <Card className="absolute right-5 bottom-6 w-[min(19rem,calc(100%-2.5rem))] border-white/10 bg-[#18181b]/95 py-3 ring-white/10 sm:right-10 lg:right-16">
        <CardHeader className="gap-0">
          <CardTitle className="flex items-center justify-between text-sm text-white">
            30 second turns
            <Clock3 className="size-4 text-white/60" />
          </CardTitle>
          <CardDescription>Every move resets the clock.</CardDescription>
        </CardHeader>
      </Card>
    </section>
  )
}
