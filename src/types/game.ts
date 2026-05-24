export type Mark = 'X' | 'O'
export type Cell = Mark | null

export type Score = {
  mark: Mark
  player: string
  wins: number
}
