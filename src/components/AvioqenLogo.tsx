interface AvioqenLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function AvioqenLogo({ variant = 'dark', size = 'md' }: AvioqenLogoProps) {
  const primaryColor = variant === 'light' ? '#FFFFFF' : '#0369A1';

  const dimensions = {
    sm: { icon: 30, text: 'text-lg tracking-[0.18em]' },
    md: { icon: 36, text: 'text-xl tracking-[0.2em]' },
    lg: { icon: 44, text: 'text-2xl tracking-[0.22em]' },
  }[size];

  return (
    <span className="inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0">
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Uppercase A frame with transparent center */}
        <path
          d="M20 3L3 35H8.5L20 11.5L31.5 35H37L20 3Z"
          fill={primaryColor}
        />
        {/* Centered airplane illustration in the exact same color */}
        <path
          d="M20 15.5C20.75 15.5 21.25 16.55 21.25 18.1V21.7L25.8 25.9V27.65L21.25 25.4V30.5L23.6 32.7V34L20 32.9L16.4 34V32.7L18.75 30.5V25.4L14.2 27.65V25.9L18.75 21.7V18.1C18.75 16.55 19.25 15.5 20 15.5Z"
          fill={primaryColor}
        />
      </svg>
      <span
        className={`font-sans font-bold uppercase leading-none ${dimensions.text}`}
        style={{ color: primaryColor }}
      >
        AVIOQEN
      </span>
    </span>
  );
}
