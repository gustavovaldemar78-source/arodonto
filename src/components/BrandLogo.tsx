import React from 'react';
import { CLINIC } from '../data/clinic';

interface BrandLogoProps {
  compact?: boolean;
  subtitle?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  subtitle = CLINIC.subtitle,
}) => (
  <span className="brand-link" style={{ gap: compact ? 10 : 12 }}>
    <span className="brand-logo-frame">
      <img
        src="/images/logo-ar-odontologia.png"
        alt="Logo AR Odontologia"
        className="brand-logo-img"
        width={48}
        height={52}
      />
    </span>
    <span className="brand-text">
      <span className="brand-name">{CLINIC.name}</span>
      {!compact && <span className="brand-sub">{subtitle}</span>}
    </span>
  </span>
);
