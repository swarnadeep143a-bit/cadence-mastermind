import React from 'react';

interface StarProps {
  className?: string;
  variant?: 'filled' | 'outline' | 'four-point';
}

export const StarDecor: React.FC<StarProps> = ({
  className = 'w-12 h-12',
  variant = 'filled',
}) => {
  if (variant === 'four-point') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M32 2C33.8 20.4 43.6 30.2 62 32C43.6 33.8 33.8 43.6 32 62C30.2 43.6 20.4 33.8 2 32C20.4 30.2 30.2 20.4 32 2Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'outline') {
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <path
          d="M60 4L67.4 41.2L101.6 23.6L78.8 54.4L116 60L78.8 65.6L101.6 96.4L67.4 78.8L60 116L52.6 78.8L18.4 96.4L41.2 65.6L4 60L41.2 54.4L18.4 23.6L52.6 41.2L60 4Z"
          fill="#070d0b"
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 4L67.4 41.2L101.6 23.6L78.8 54.4L116 60L78.8 65.6L101.6 96.4L67.4 78.8L60 116L52.6 78.8L18.4 96.4L41.2 65.6L4 60L41.2 54.4L18.4 23.6L52.6 41.2L60 4Z"
        fill="currentColor"
      />
    </svg>
  );
};
