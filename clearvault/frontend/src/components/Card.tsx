import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  className?: string;
  right?: ReactNode;
  children: ReactNode;
}

export function Card({ title, className, right, children }: CardProps) {
  return (
    <section className={`card ${className ?? ''}`}>
      <div className="card-head">
        <div className="card-title">
          <span className="dot" />
          {title}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

export function SourcePill({ source }: { source: 'live' | 'mock' }) {
  return source === 'live' ? (
    <span className="pill live">
      <span className="led pulse" /> live
    </span>
  ) : (
    <span className="pill mock">
      <span className="led" /> mock
    </span>
  );
}
