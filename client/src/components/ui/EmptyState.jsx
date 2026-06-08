import React from 'react';
import Button from './Button';

export default function EmptyState({ icon, title, description, actionLabel, actionHref, onAction }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state-icon">{icon}</div>}
      <h3 className="empty-state-title">{title}</h3>
      {description && <p className="empty-state-desc">{description}</p>}
      {actionLabel && actionHref && (
        <Button href={actionHref} variant="primary">{actionLabel}</Button>
      )}
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="primary">{actionLabel}</Button>
      )}
    </div>
  );
}
