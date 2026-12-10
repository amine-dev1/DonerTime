const base = {
  viewBox: '0 0 24 24',
  width: 20,
  height: 20,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.25,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

export const Arrow = ({ back }: { back?: boolean }) => (
  <svg {...base} className={`btn-icon shrink-0 ${back ? 'rotate-180' : ''}`}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Chat = () => (
  <svg {...base} className="shrink-0">
    <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z" />
  </svg>
)
