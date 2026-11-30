import React from 'react';

interface ContentBoxProps {
  eyebrow?: string;
  title: string;
  description?: string;
  variant?: 'green' | 'purple' | 'yellow';
  icon?: React.ReactNode;
  className?: string;
}

export const ContentBox: React.FC<ContentBoxProps> = ({
  eyebrow,
  title,
  description,
  variant = 'green',
  icon,
  className = '',
}) => {
  const borderClass =
    variant === 'purple'
      ? 'border-accentTwo text-accentTwo'
      : variant === 'yellow'
      ? 'border-accentThree text-accentThree'
      : 'border-accent text-accent';

  const headingClass =
    variant === 'purple'
      ? 'text-accentTwo'
      : variant === 'yellow'
      ? 'text-accentThree'
      : 'text-accent';

  return (
    <div className={`content-box ${className}`}>
      {eyebrow && (
        <span className="font-mono text-[10px] tracking-widest text-muted uppercase block mb-2">
          {eyebrow}
        </span>
      )}
      <div className={`flex items-center gap-3 border ${borderClass} px-4 py-1.5 rounded-sm`}>
        {icon && <span className="w-6 h-6 flex items-center justify-center">{icon}</span>}
        <h2 className={`font-serif text-3xl sm:text-4xl uppercase tracking-wider ${headingClass}`}>
          {title}
        </h2>
      </div>
      {description && (
        <p className="font-mono text-sm sm:text-base leading-relaxed text-crt text-justify mt-3">
          {description}
        </p>
      )}
    </div>
  );
};
