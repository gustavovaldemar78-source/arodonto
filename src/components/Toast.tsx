import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onMouseEnter, onMouseLeave }) => (
  <div className="toast-region" aria-live="polite" aria-atomic="true">
    <div
      className={`toast-card ${message ? 'is-open' : ''}`}
      role="status"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <CheckCircle2 size={18} strokeWidth={2.2} className="toast-icon" aria-hidden="true" />
      <span>{message ?? ''}</span>
    </div>
  </div>
);
