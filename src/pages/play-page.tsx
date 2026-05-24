import { useEffect, useMemo, useState } from 'react'
import { Clock3, RotateCcw, Trophy } from 'lucide-react'
import { MarkBadge } from '@/components/mark-badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  EMPTY_BOARD,
  findWinningLine,
  getOtherMark,
  readScores,
  saveScores,
  TURN_SECONDS,
  type Cell,
  type Mark,
  type Score,
} from '@/lib/game'
import { cn } from '@/lib/utils'

type ResultReason = 'line' | 'timeout'

type RoundResult = {
  reason: ResultReason
  winner: Mark
}

type PlayPageProps = {
  navigate: (path: string) => void
}

export function PlayPage({ navigate }: PlayPageProps) {
  const [board, setBoard] = useState<Cell[]>(EMPTY_BOARD)
  const [turn, setTurn] = useState<Mark>('X')
  const [secondsLeft, setSecondsLeft] = useState(TURN_SECONDS)
  const [roundResult, setRoundResult] = useState<RoundResult | null>(null)
  const [scores, setScores] = useState<Score[]>(readScores)

  const winningLine = useMemo(() => findWinningLine(board), [board])
  const boardIsFull = board.every(Boolean)
  const isRoundLive = !roundResult && !winningLine && !boardIsFull
  const timerPercent = (secondsLeft / TURN_SECONDS) * 100

  useEffect(() => {
    saveScores(scores)
  }, [scores])

  useEffect(() => {
    if (!isRoundLive) {
      return
    }

    const timerId = window.setInterval(() => {
      setSecondsLeft((time) => Math.max(time - 1, 0))
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [isRoundLive, turn])

  useEffect(() => {
    if (secondsLeft > 0 || !isRoundLive) {
      return
    }

    finishRound(getOtherMark(turn), 'timeout')
  }, [isRoundLive, secondsLeft, turn])

  function finishRound(winner: Mark, reason: ResultReason) {
    setRoundResult((currentResult) => {
      if (currentResult) {
        return currentResult
      }

      setScores((currentScores) =>
        currentScores.map((score) =>
          score.mark === winner ? { ...score, wins: score.wins + 1 } : score,
        ),
      )

      return { winner, reason }
    })
  }

  function resetBoard() {
    setBoard(EMPTY_BOARD)
    setTurn('X')
    setSecondsLeft(TURN_SECONDS)
    setRoundResult(null)
  }

  function claimCell(index: number) {
    if (!isRoundLive || board[index]) {
      return
    }

    const nextBoard = board.map((cell, cellIndex) =>
      cellIndex === index ? turn : cell,
    )
    const nextWinningLine = findWinningLine(nextBoard)

    setBoard(nextBoard)

    if (nextWinningLine) {
      finishRound(turn, 'line')
      return
    }

    if (!nextBoard.every(Boolean)) {
      setTurn(getOtherMark(turn))
      setSecondsLeft(TURN_SECONDS)
    }
  }

  const winnerScore = roundResult
    ? scores.find((score) => score.mark === roundResult.winner)
    : null
  const activePlayer = scores.find((score) => score.mark === turn)
  const status = roundResult
    ? roundResult.reason === 'timeout'
      ? `${winnerScore?.player} wins because time ran out.`
      : `${winnerScore?.player} wins the round.`
    : boardIsFull
      ? 'Round drawn.'
      : `${activePlayer?.player} plays ${turn}.`

  return (
    <section className="px-5 py-8 sm:px-10 lg:px-16" aria-label="Tic Tac Toe game">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[18rem_minmax(22rem,36rem)_1fr]">
        <div className="grid content-start gap-4">
          <Card className="border-white/10 bg-[#18181b] ring-white/10">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                Turn timer
                <Clock3 className="size-4 text-white/55" />
              </CardTitle>
              <CardDescription>{status}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <strong className="block text-5xl leading-none text-white">
                {secondsLeft}s
              </strong>
              <Progress
                className={cn(
                  'h-2 bg-white/10',
                  secondsLeft <= 10 &&
                  isRoundLive &&
                  '[&_[data-slot=progress-indicator]]:bg-[#ff1763]',
                )}
                value={timerPercent}
              />
            </CardContent>
          </Card>

          {scores.map((score) => (
            <Card
              className={cn(
                'border-white/10 bg-[#18181b] ring-white/10',
                turn === score.mark &&
                isRoundLive &&
                'border-white/30 ring-white/25',
              )}
              key={score.mark}
              size="sm"
            >
              <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-3">
                <MarkBadge mark={score.mark} />
                <div>
                  <CardTitle className="text-white">{score.player}</CardTitle>
                  <CardDescription>{score.wins} wins</CardDescription>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="border-white/10 bg-[#0d0d0e] ring-white/10">
          <CardHeader className="border-b border-white/8">
            <CardTitle className="text-2xl text-white">Make your move</CardTitle>
            <CardDescription>Claim three squares in a line.</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="grid aspect-square grid-cols-3 grid-rows-3">
              {board.map((cell, index) => (
                <Button
                  aria-label={
                    cell ? `Square ${index + 1}: ${cell}` : `Claim square ${index + 1}`
                  }
                  className={cn(
                    'h-full min-h-0 rounded-none border-0 bg-transparent p-0 text-[clamp(3.2rem,10vw,7rem)] font-semibold text-white hover:bg-white/5 disabled:opacity-100',
                    index % 3 !== 2 && 'border-r-[5px] border-r-white',
                    index < 6 && 'border-b-[5px] border-b-white',
                    winningLine?.includes(index) && 'bg-white text-black hover:bg-white',
                  )}
                  disabled={Boolean(cell) || !isRoundLive}
                  key={index}
                  onClick={() => claimCell(index)}
                  type="button"
                  variant="ghost"
                >
                  {cell}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid content-center gap-3 lg:justify-start">
          <Button
            className="h-11 rounded-full bg-white px-7 text-black hover:bg-white/85"
            onClick={resetBoard}
          >
            <RotateCcw data-icon="inline-start" />
            New round
          </Button>
          <Button
            className="h-11 rounded-full border-white/70 px-7 text-white hover:bg-white hover:text-black"
            onClick={() => navigate('/leaderboard')}
            variant="outline"
          >
            <Trophy data-icon="inline-start" />
            Leaderboard
          </Button>
        </div>
      </div>
    </section>
  )
}
