import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { Mark } from '@/lib/game'

export function MarkBadge({ mark }: { mark: Mark }) {
  return (
    <Badge
      className={cn(
        'size-11 justify-center rounded-full border text-base font-semibold',
        mark === 'X'
          ? 'border-white/15 bg-white text-black'
          : 'border-white/25 bg-transparent text-white',
      )}
      variant="outline"
    >
      {mark}
    </Badge>
  )
}
