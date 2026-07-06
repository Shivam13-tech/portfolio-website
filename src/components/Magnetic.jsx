import { useMagnetic } from '../hooks/useMagnetic.js'

export default function Magnetic({ as: Tag = 'button', strength = 14, className = '', children, ...props }) {
  const ref = useMagnetic(strength)
  return (
    <Tag ref={ref} className={className} {...props}>
      {children}
    </Tag>
  )
}
