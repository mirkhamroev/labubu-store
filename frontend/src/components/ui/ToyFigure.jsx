// Toy cutout image. Transparent PNGs rendered with a soft drop shadow so they
// read as figures floating above the panel.
//
// Intrinsic width/height (the source PNGs are square 512×512) reserve aspect
// ratio to prevent layout shift; CSS still controls the displayed size.
// `priority` marks an above-the-fold image (e.g. the hero) so it loads eagerly.
export default function ToyFigure({
  src,
  alt = '',
  className = '',
  style,
  priority = false,
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={512}
      height={512}
      loading={priority ? 'eager' : 'lazy'}
      fetchpriority={priority ? 'high' : 'auto'}
      decoding="async"
      draggable={false}
      className={`select-none ${className}`}
      style={{
        objectFit: 'contain',
        // Never let a figure exceed its container width — keeps images
        // responsive regardless of the source PNG's intrinsic size.
        maxWidth: '100%',
        filter: 'drop-shadow(0 12px 16px rgba(10,8,24,.35))',
        ...style,
      }}
    />
  )
}
