import type { ReactNode } from 'react';

type Props = { title: string; description: string; status?: string; children?: ReactNode };
export function CapabilityCard({ title, description, status, children }: Props) {
  const isError = Boolean(status && /unable/i.test(status));
  return <section className="card h-100"><div className="card-body"><h2 className="h4">{title}</h2><p>{description}</p>
    {status && <p role={isError ? 'alert' : 'status'}>{status}</p>}
    {!status && children}
  </div></section>;
}
