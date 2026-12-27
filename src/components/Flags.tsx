import React from 'react';

export const FlagBR: React.FC<{ width?: number; height?: number }> = ({ width = 20, height = 14 }) => (
  <svg width={width} height={height} viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: 3, flexShrink: 0 }}>
    <rect width="20" height="14" fill="#009B3A" />
    <polygon points="10,1.8 18.2,7 10,12.2 1.8,7" fill="#FEDF00" />
    <circle cx="10" cy="7" r="3" fill="#002776" />
    <path d="M7.2 6.4C9 5.9 11 6.1 12.8 7.2" stroke="#FFFFFF" strokeWidth="0.7" fill="none" />
  </svg>
);

export const FlagUS: React.FC<{ width?: number; height?: number }> = ({ width = 20, height = 14 }) => (
  <svg width={width} height={height} viewBox="0 0 20 14" aria-hidden="true" style={{ borderRadius: 3, flexShrink: 0 }}>
    <rect width="20" height="14" fill="#FFFFFF" />
    <rect y="0" width="20" height="1.55" fill="#B22234" />
    <rect y="3.1" width="20" height="1.55" fill="#B22234" />
    <rect y="6.2" width="20" height="1.55" fill="#B22234" />
    <rect y="9.3" width="20" height="1.55" fill="#B22234" />
    <rect y="12.4" width="20" height="1.6" fill="#B22234" />
    <rect width="8.5" height="7.75" fill="#3C3B6E" />
    <circle cx="2" cy="1.8" r="0.5" fill="#FFFFFF" />
    <circle cx="4.2" cy="1.8" r="0.5" fill="#FFFFFF" />
    <circle cx="6.4" cy="1.8" r="0.5" fill="#FFFFFF" />
    <circle cx="3.1" cy="3.8" r="0.5" fill="#FFFFFF" />
    <circle cx="5.3" cy="3.8" r="0.5" fill="#FFFFFF" />
    <circle cx="2" cy="5.8" r="0.5" fill="#FFFFFF" />
    <circle cx="4.2" cy="5.8" r="0.5" fill="#FFFFFF" />
    <circle cx="6.4" cy="5.8" r="0.5" fill="#FFFFFF" />
  </svg>
);
