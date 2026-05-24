import { useState } from 'react'
import { MarkBadge } from '@/components/mark-badge'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DEFAULT_SCORES, readScores, saveScores } from '@/lib/game'

type LeaderboardPageProps = {
  navigate: (path: string) => void
}

export function LeaderboardPage({ navigate }: LeaderboardPageProps) {
  const [scores, setScores] = useState(readScores)
  const leadingScores = [...scores].sort(
    (first, second) => second.wins - first.wins,
  )

  function clearLeaderboard() {
    setScores(DEFAULT_SCORES)
    saveScores(DEFAULT_SCORES)
  }

  return (
    <section className="px-5 py-8 sm:px-10 lg:px-16" aria-label="Leaderboard">
      <Card className="mx-auto max-w-3xl border-white/10 bg-[#18181b] ring-white/10">
        <CardHeader className="border-b border-white/8">
          <CardTitle className="text-3xl text-white">Watch leaderboard</CardTitle>
          <CardDescription>Wins are stored in this browser.</CardDescription>
          <CardAction>
            <Badge
              className="rounded-full border-white/15 bg-white/5 px-3 text-white"
              variant="outline"
            >
              {scores.reduce((total, score) => total + score.wins, 0)} rounds
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-white/10 hover:bg-transparent">
                <TableHead className="text-white/55">Rank</TableHead>
                <TableHead className="text-white/55">Player</TableHead>
                <TableHead className="text-white/55">Mark</TableHead>
                <TableHead className="text-right text-white/55">Wins</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leadingScores.map((score, index) => (
                <TableRow className="border-white/10 hover:bg-white/5" key={score.mark}>
                  <TableCell className="font-medium text-white">#{index + 1}</TableCell>
                  <TableCell className="text-base font-semibold text-white">
                    {score.player}
                  </TableCell>
                  <TableCell>
                    <MarkBadge mark={score.mark} />
                  </TableCell>
                  <TableCell className="text-right text-lg font-semibold text-white">
                    {score.wins}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="mx-auto mt-5 flex max-w-3xl flex-wrap gap-3">
        <Button
          className="h-11 rounded-full bg-white px-7 text-black hover:bg-white/85"
          onClick={() => navigate('/play')}
        >
          Play again
        </Button>
        <Button
          className="h-11 rounded-full border-white/70 px-7 text-white hover:bg-white hover:text-black"
          onClick={clearLeaderboard}
          variant="outline"
        >
          Reset scores
        </Button>
      </div>
    </section>
  )
}
