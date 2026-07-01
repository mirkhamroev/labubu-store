// Toy cutout image. Transparent PNGs rendered with a soft drop shadow so they
// read as figures floating above the panel.
export default function ToyFigure({ src, alt = '', className = '', style }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      className={`select-none ${className}`}
      style={{
        objectFit: 'contain',
        filter: 'drop-shadow(0 12px 16px rgba(10,8,24,.35))',
        ...style,
      }}
    />
  )
}
