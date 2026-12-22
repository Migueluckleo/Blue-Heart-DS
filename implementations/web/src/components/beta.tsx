import { FlaskIcon } from '@phosphor-icons/react/dist/csr/Flask';
import type { Icon } from '@phosphor-icons/react';

export interface BetaProps {
  size?: 'small' | 'medium' | 'large' | 'compact';
  surface?: 'light' | 'on-color';
  label?: string;
  icon?: Icon;
  showIcon?: boolean;
}

export function Beta({ size = 'small', surface = 'light', label = 'Beta', icon = FlaskIcon, showIcon = true }: BetaProps) {
  const Glyph = size === 'large' ? FlaskIcon : icon;
  const compact = size === 'compact';
  const iconVisible = compact || size === 'large' || showIcon;
  return <span className="bh-beta" data-blueheart="beta" data-size={size} data-surface={surface} aria-hidden={compact || undefined}>
    {iconVisible && <Glyph className="bh-beta-icon" aria-hidden="true" weight="fill"/>}
    {!compact && <span className="bh-beta-label">{size === 'large' ? 'Beta' : label}</span>}
  </span>;
}
