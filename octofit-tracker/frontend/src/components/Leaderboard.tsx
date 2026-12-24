import { CapabilityCard } from './CapabilityCard.js';
import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Ranking = { teamName: string; totalPoints: number; rank: number };

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Ranking[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    getJson<{ leaderboard: Ranking[] }>('/api/leaderboard')
      .then((data) => { setLeaderboard(data.leaderboard); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);
  return <CapabilityCard title="Leaderboard" description="Compare team point totals." status={status === 'loading' ? 'Loading leaderboard...' : status === 'error' ? 'Unable to load leaderboard.' : leaderboard.length ? undefined : 'No leaderboard scores yet.'}>
    {leaderboard.map((entry) => <p key={entry.teamName}>{entry.rank}. {entry.teamName} - {entry.totalPoints} points</p>)}
  </CapabilityCard>;
}
