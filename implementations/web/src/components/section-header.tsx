import type { ReactNode } from 'react';

export interface SectionHeaderProps {
  title: string;
  logoInsteadTitle?: boolean;
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
  description?: string;
  breadcrumbs?: ReactNode;
  status?: ReactNode;
  updated?: ReactNode;
  actions?: ReactNode;
  inputs?: ReactNode;
  showBreadcrumbs?: boolean;
  showStatus?: boolean;
  showDescription?: boolean;
  showUpdated?: boolean;
  showActions?: boolean;
  showInputs?: boolean;
  className?: string;
}

export function SectionHeader({title, headingLevel = 2, logoInsteadTitle = false, description, breadcrumbs, status, updated, actions, inputs,
  showBreadcrumbs = true, showStatus = true, showDescription = true, showUpdated = true, showActions = true, showInputs = true,
  className}: SectionHeaderProps) {
  const Heading = (`h${headingLevel}`) as const;
  const route = showBreadcrumbs && breadcrumbs;
  const state = showStatus && status;
  const date = showUpdated && updated;
  const general = showActions && actions;
  const filters = showInputs && inputs;
  return <header className={['bh-section-header',className].filter(Boolean).join(' ')} data-blueheart="section-header">
    {(route || state) && <div className="bh-section-header-context">
      {route && <div className="bh-section-header-route">{route}</div>}
      {state && <div className="bh-section-header-status">{state}</div>}
    </div>}
    <div className="bh-section-header-content">
      <div className="bh-section-header-heading">
        <Heading className={logoInsteadTitle ? 'bh-section-header-logo' : 'bh-section-header-title'}>
          {logoInsteadTitle
            ? <img src="/assets/section-header-beni.svg" width={65} height={24} alt={title}/>
            : title}
        </Heading>
        {showDescription && description && <p className="bh-section-header-description">{description}</p>}
      </div>
      {(date || general) && <div className="bh-section-header-metadata">
        {date && <div className="bh-section-header-updated">{date}</div>}
        {general && <div className="bh-section-header-actions">{general}</div>}
      </div>}
    </div>
    {filters && <div className="bh-section-header-inputs">{filters}</div>}
  </header>;
}
