import React from 'react';

interface ContentBoxProps {
  eyebrow?: string;
  title: string;
  description?: string;
  variant?: 'green' | 'purple' | 'yellow';
  icon?: React.ReactNode;
  align?: 'left' | 'right' | 'center';
  className?: string;
}

export const ContentBox: React.FC<ContentBoxProps> = ({
  eyebrow,
  title,
  description,
  variant = 'green',
  icon,
  align = 'left',
  className = '',
}) => {
  const colorClass =
    variant === 'purple'
      ? 'content-box-purple text-accentTwo'
      : variant === 'yellow'
      ? 'content-box-yellow text-accentThree'
      : 'text-accent';

  const headingColor =
    variant === 'purple'
      ? 'text-accentTwo'
      : variant === 'yellow'
      ? 'text-accentThree'
      : 'text-accent';

  return (
    <div
      className={`max-w-[440px] flex flex-col gap-3 ${
        align === 'right' ? 'items-end text-right' : align === 'center' ? 'items-center text-center' : 'items-start text-left'
      } ${className}`}
    >
      <div className={`content-box-header rounded-sm ${colorClass}`}>
        {icon && <span className="w-4 h-4 flex items-center justify-center">{icon}</span>}
        <h2 className={`text-2xl sm:text-3xl font-serif uppercase tracking-wider ${headingColor}`}>
          {title}
        </h2>
      </div>

      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          {eyebrow}
        </span>
      )}

      {description && (
        <p className="font-mono text-sm leading-relaxed text-crt">
          {description}
        </p>
      )}
    </div>
  );
};
