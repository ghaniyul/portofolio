import { brands } from './brands.js'

// Hand-drawn interface icons: square caps and mitred joins, to match the hard-edged
// project cards instead of the rounded default icon-set look.
const paths = {
  build: 'M8 7 3 12l5 5M16 7l5 5-5 5M14 4l-4 16',
  explore: 'M9 3h6M10 3v6L4.5 19.5A1 1 0 0 0 5.4 21h13.2a1 1 0 0 0 .9-1.5L14 9V3M7 15h10',
  teach: 'M2 8l10-5 10 5-10 5L2 8Zm4 2.5V16c2 2 10 2 12 0v-5.5M22 8v6',
  mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7',
  arrowUp: 'M12 20V5M5 11l7-7 7 7',
  arrowRight: 'M4 12h15M13 6l6 6-6 6',
  arrowDown: 'M12 4v15M6 13l6 6 6-6',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  code: 'M8 7 3 12l5 5M16 7l5 5-5 5',
  design: 'M12 3v18M3 12h18M7 3h10v18H7z',
  download: 'M12 3v12M6 10l6 6 6-6M4 20h16',
  close: 'M5 5l14 14M19 5 5 19',
  menu: 'M3 7h18M3 12h18M3 17h18',
  pause: 'M8 5v14M16 5v14',
  play: 'M7 4v16l13-8L7 4Z',
  swap: 'M4 8h14l-4-4M20 16H6l4 4',
  pin: 'M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  cap: 'M2 9l10-5 10 5-10 5L2 9Zm4 2.5V17c2 2 10 2 12 0v-5.5',
}

const linkedin =
  'M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z'

export function Icon({ name, size = 20, className = '', strokeWidth = 2 }) {
  if (name === 'linkedin') {
    return (
      <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d={linkedin} fill="currentColor" />
      </svg>
    )
  }
  if (name === 'github') return <BrandIcon slug="siGithub" size={size} className={className} />
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  )
}

export function BrandIcon({ slug, size = 16, className = '', colored = false }) {
  const icon = slug ? brands[slug] : null
  if (!icon) return null
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={icon.path} fill={colored ? `#${icon.hex}` : 'currentColor'} />
    </svg>
  )
}
