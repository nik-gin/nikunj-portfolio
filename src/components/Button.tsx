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
  const colorStyles =
    variant === 'purple'
      ? 'border-[#bb7bfc] text-[#bb7bfc] hover:bg-[#bb7bfc]'
      : variant === 'yellow'
      ? 'border-[#dad45e] text-[#dad45e] hover:bg-[#dad45e]'
      : 'border-[#7eac81] text-[#7eac81] hover:bg-[#7eac81]';

  const barColor =
    variant === 'purple'
      ? 'bg-[#bb7bfc] shadow-[0_0_12px_#bb7bfc]'
      : variant === 'yellow'
      ? 'bg-[#dad45e] shadow-[0_0_12px_#dad45e]'
      : 'bg-[#7eac81] shadow-[0_0_12px_#7eac81]';

  const content = (
    <>
      <span className="circles" aria-hidden="true" />
      <span className="font-serif text-xl sm:text-2xl leading-none z-10 whitespace-nowrap">
        {children}
      </span>
      {/* Signature Right Horizontal Glowing Bar */}
      <span
        className={`absolute right-0 top-0 bottom-0 my-auto h-[3px] w-1/4 ${barColor} group-hover:w-full group-hover:h-full transition-all duration-300 pointer-events-none -z-0`}
      />
    </>
  );

  const baseClasses = `btn group relative inline-flex items-center gap-3 h-12 px-4 pr-16 sm:pr-24 border-2 border-double bg-transparent hover:border-transparent hover:text-[#181717] transition-all duration-300 text-decoration-none select-none overflow-hidden cursor-pointer ${colorStyles} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={baseClasses}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
};
