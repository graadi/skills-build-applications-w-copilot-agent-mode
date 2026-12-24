import { CapabilityCard } from './CapabilityCard.js';
import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Suggestion = { title: string; reason?: string };

export default function Workouts() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    getJson<{ suggestions: Suggestion[] }>('/api/workouts/suggestions/mona%40example.com')
      .then((data) => { setSuggestions(data.suggestions); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);
  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns." status={status === 'loading' ? 'Loading workout suggestions...' : status === 'error' ? 'Unable to load workout suggestions.' : suggestions.length ? undefined : 'No workout suggestions yet.'}>
    {suggestions.map((suggestion, index) => <p key={index}>{suggestion.title}{suggestion.reason ? ` - ${suggestion.reason}` : ''}</p>)}
  </CapabilityCard>;
}
