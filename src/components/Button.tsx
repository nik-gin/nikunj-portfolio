import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'green' | 'purple' | 'yellow';
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'green',
  href,
  onClick,
  className = '',
}) => {
  const variantClass =
    variant === 'purple'
      ? 'btn-tailord-purple'
      : variant === 'yellow'
      ? 'btn-tailord-yellow'
      : '';

  const content = (
    <>
      <span className="circles-glyph" />
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={`btn-tailord ${variantClass} ${className}`}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={`btn-tailord ${variantClass} ${className}`}>
      {content}
    </button>
  );
};
