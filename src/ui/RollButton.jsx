import Magnet from '../components/Magnet.jsx'
import { Icon } from './Icon.jsx'

// Primary action. The label rolls to a second copy on hover so the press target
// answers the pointer; Magnet pulls it slightly toward the cursor on desktop.
export function RollButton({
  as = 'a',
  children,
  icon,
  variant = 'solid',
  size = 'md',
  magnet = true,
  className = '',
  ...props
}) {
  const Tag = as
  const label = (
    <>
      <span className="roll__track">
        <span className="roll__label">{children}</span>
        <span className="roll__label roll__label--clone" aria-hidden="true">
          {children}
        </span>
      </span>
      {icon ? <Icon name={icon} size={size === 'lg' ? 20 : 18} className="roll__icon" /> : null}
    </>
  )
  const button = (
    <Tag className={`roll roll--${variant} roll--${size} ${className}`.trim()} {...props}>
      {label}
    </Tag>
  )
  if (!magnet) return button
  return (
    <Magnet padding={40} magnetStrength={4} maxOffset={10} wrapperClassName="roll-magnet">
      {button}
    </Magnet>
  )
}
