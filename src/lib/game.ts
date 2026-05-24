export type Mark = 'X' | 'O'
export type Cell = Mark | null

export type Score = {
  mark: Mark
  player: string
  wins: number
}

export const TURN_SECONDS = 30
export const SCORE_KEY = 'tic-tac-toe-scores'
export const EMPTY_BOARD: Cell[] = Array(9).fill(null)

export const DEFAULT_SCORES: Score[] = [
  { mark: 'X', player: 'Player X', wins: 0 },
  { mark: 'O', player: 'Player O', wins: 0 },
]

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function readScores() {
  const savedScores = window.localStorage.getItem(SCORE_KEY)

  if (!savedScores) {
    return DEFAULT_SCORES
  }

  try {
    const parsedScores = JSON.parse(savedScores) as Score[]

    if (
      Array.isArray(parsedScores) &&
      parsedScores.length === 2 &&
      parsedScores.every(
        (score) =>
          (score.mark === 'X' || score.mark === 'O') &&
          typeof score.player === 'string' &&
          typeof score.wins === 'number',
      )
    ) {
      return parsedScores
    }
  } catch {
    return DEFAULT_SCORES
  }

  return DEFAULT_SCORES
}

export function saveScores(scores: Score[]) {
  window.localStorage.setItem(SCORE_KEY, JSON.stringify(scores))
}

export function findWinningLine(board: Cell[]) {
  return (
    WIN_LINES.find(([first, second, third]) => {
      const mark = board[first]
      return mark && mark === board[second] && mark === board[third]
    }) ?? null
  )
}

export function getOtherMark(mark: Mark): Mark {
  return mark === 'X' ? 'O' : 'X'
}
