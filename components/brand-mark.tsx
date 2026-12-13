interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "size-11" }: BrandMarkProps): React.JSX.Element {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="46" height="46" rx="10" fill="#F5B82E" />
      <path d="M12 15.5 24 9l12 6.5v14L24 36l-12-6.5v-14Z" stroke="#10243A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="m12.5 16 11.5 6.5L35.5 16M24 22.5V36" stroke="#10243A" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M18 28.5 24 32l6-3.5" stroke="#10243A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M29.5 11.8h5.2v5.1" stroke="#10243A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
