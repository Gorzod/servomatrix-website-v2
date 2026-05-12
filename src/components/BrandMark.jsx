export default function BrandMark({ size = 22, className = '' }) {
  return (
    <svg
      className={`brand-mark ${className}`}
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <rect x="0.5" y="0.5" width="21" height="21" stroke="currentColor" />
      <path d="M5 11H17M11 5V17" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="11" cy="11" r="2.5" fill="currentColor" />
    </svg>
  )
}
