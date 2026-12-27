import React from 'react';

interface IconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export const ToothIcon: React.FC<IconProps> = ({ size = 38, strokeWidth = 1.75, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7.5 3.5C5 3.5 3.5 5.4 3.5 8c0 2.7 1.1 5 1.9 7.8.7 2.4 1.4 4.7 2.9 4.7 1.4 0 2-3.1 2.9-4.9.4-.7 1.2-.7 1.6 0 .9 1.8 1.5 4.9 2.9 4.9 1.5 0 2.2-2.3 2.9-4.7.8-2.8 1.9-5.1 1.9-7.8 0-2.6-1.5-4.5-4-4.5-1.8 0-3.1.9-4.5.9-1.4 0-2.7-.9-4.5-.9Z" />
  </svg>
);

export const ToothSparkleIcon: React.FC<IconProps> = ({
  size = 38,
  strokeWidth = 1.75,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7.2 4.5C5 4.5 3.5 6.2 3.5 8.6c0 2.5 1 4.6 1.8 7.2.6 2.2 1.2 4.2 2.6 4.2 1.3 0 1.8-2.8 2.6-4.4.3-.6 1.1-.6 1.4 0 .8 1.6 1.3 4.4 2.6 4.4 1.4 0 2-2 2.6-4.2.5-1.6 1-3 1.4-4.5" />
    <path d="M7.2 4.5c1.7 0 2.9.8 4 .8.8 0 1.6-.2 2.5-.5" />
    <path d="M18.5 3v4M16.5 5h4" />
    <path d="M15.2 7.5v1.6M14.4 8.3h1.6" />
  </svg>
);

export const ToothPlusIcon: React.FC<IconProps> = ({
  size = 38,
  strokeWidth = 1.75,
  className,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7.2 4C4.9 4 3.5 5.8 3.5 8.2c0 2.6 1.1 4.8 1.9 7.5.6 2.3 1.3 4.3 2.7 4.3 1.3 0 1.9-2.8 2.7-4.5.3-.6 1.1-.6 1.4 0 .8 1.7 1.4 4.5 2.7 4.5 1.1 0 1.7-1.2 2.2-2.7" />
    <path d="M7.2 4c1.6 0 2.8.8 4 .8 1.2 0 2.4-.8 4-.8 1.9 0 3.2 1.2 3.6 3" />
    <circle cx="17.5" cy="12.5" r="3.8" fill="currentColor" fillOpacity="0.14" />
    <path d="M17.5 10.7v3.6M15.7 12.5h3.6" />
  </svg>
);

export const EmergencyCrossIcon: React.FC<IconProps> = ({ size = 34, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <rect x="9.5" y="3.5" width="5" height="17" rx="1.6" />
    <rect x="3.5" y="9.5" width="17" height="5" rx="1.6" />
  </svg>
);
