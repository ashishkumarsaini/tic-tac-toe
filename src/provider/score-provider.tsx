import { createContext, useContext, useState } from "react";
import { readScores } from "../lib/game";
import type { Score } from "@/types/game";

type ScoreContextType = {
  scores: Score[];
  leadingScores: Score[];
  setScores: (scores: Score[]) => void;
}

const ScoreContext = createContext<ScoreContextType | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useScore = () => {
  const context = useContext(ScoreContext);
  if (!context) {
    throw new Error('useScore must be used within a ScoreProvider');
  }
  return context;
}

export const ScoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [scores, setScores] = useState(readScores);

  const leadingScores = [...scores].sort(
    (first, second) => second.wins - first.wins,
  );

  return (
    <ScoreContext.Provider value={{ scores, leadingScores, setScores }}>
      {children}
    </ScoreContext.Provider>
  );
};