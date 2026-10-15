import type { ReactNode } from 'react';

type Props = {
  /** Small label, top left. */
  eyebrow: ReactNode;
  /** Right side of the top bar — a count, a year, a response time. */
  meta?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
};

/**
 * Magazine flag: a hairline meta bar, an oversized title
 * and the standfirst pulled to the right on its own rule.
 */
export default function PageHead({ eyebrow, meta, title, lede, children }: Props) {
  return (
    <header className="masthead">
      <div className="wrap">
        <div className="masthead-bar">
          <span className="eyebrow">{eyebrow}</span>
          {meta && <span className="masthead-meta">{meta}</span>}
        </div>

        <div className="masthead-body reveal" data-reveal="stagger">
          <h1 className="masthead-title">{title}</h1>
          {lede && <p className="lede masthead-lede">{lede}</p>}
        </div>

        {children}
      </div>
    </header>
  );
}
