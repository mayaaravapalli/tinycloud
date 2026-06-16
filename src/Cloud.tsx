type CloudProps = {
  className?: string
  size?: 'logo' | 'stage'
}

export default function Cloud({ className = '', size = 'stage' }: CloudProps) {
  return (
    <img
      className={`cloud-img cloud-${size}${className ? ` ${className}` : ''}`}
      src="/cloud.png"
      alt=""
      aria-hidden
      draggable={false}
    />
  )
}
