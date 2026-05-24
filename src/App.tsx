import { useEffect, useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { HomePage } from '@/pages/home-page'
import { LeaderboardPage } from '@/pages/leaderboard-page'
import { PlayPage } from '@/pages/play-page'

const ROUTES = ['/', '/play', '/leaderboard'] as const

function getPath() {
  return ROUTES.includes(window.location.pathname as (typeof ROUTES)[number])
    ? window.location.pathname
    : '/'
}

function App() {
  const [path, setPath] = useState(getPath)

  useEffect(() => {
    function handleHistoryChange() {
      setPath(getPath())
    }

    window.addEventListener('popstate', handleHistoryChange)

    return () => window.removeEventListener('popstate', handleHistoryChange)
  }, [])

  function navigate(nextPath: string) {
    if (nextPath === path) {
      return
    }

    window.history.pushState({}, '', nextPath)
    setPath(getPath())
  }

  return (
    <main className="min-h-svh overflow-hidden bg-[#060606] text-white">
      <SiteHeader navigate={navigate} path={path} />
      {path === '/' && <HomePage navigate={navigate} />}
      {path === '/play' && <PlayPage navigate={navigate} />}
      {path === '/leaderboard' && <LeaderboardPage navigate={navigate} />}
    </main>
  )
}

export default App
