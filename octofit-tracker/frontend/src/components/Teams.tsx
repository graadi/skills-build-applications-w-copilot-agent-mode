import { CapabilityCard } from './CapabilityCard.js';
import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Team = { name: string; members: string[] };

export default function Teams() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    getJson<{ teams: Team[] }>('/api/teams')
      .then((data) => { setTeams(data.teams); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);
  return <CapabilityCard title="Teams" description="Manage teams and members." status={status === 'loading' ? 'Loading teams...' : status === 'error' ? 'Unable to load teams.' : teams.length ? undefined : 'No teams yet.'}>
    {teams.map((team, index) => <p key={index}>{team.name} - {team.members.length} members</p>)}
  </CapabilityCard>;
}
