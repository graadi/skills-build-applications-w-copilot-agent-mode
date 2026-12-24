import { CapabilityCard } from './CapabilityCard.js';
import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';

type Activity = { type: string; minutes: number; points: number };

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  useEffect(() => {
    getJson<{ activities: Activity[] }>('/api/activities')
      .then((data) => { setActivities(data.activities); setStatus('ready'); })
      .catch(() => setStatus('error'));
  }, []);
  return <CapabilityCard title="Activities" description="Track student activity minutes and points." status={status === 'loading' ? 'Loading activities...' : status === 'error' ? 'Unable to load activities.' : activities.length ? undefined : 'No activities yet.'}>
    {activities.map((activity, index) => <p key={index}>{activity.type} - {activity.minutes} minutes ({activity.points} points)</p>)}
  </CapabilityCard>;
}
