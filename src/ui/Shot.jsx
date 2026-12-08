import { useEffect, useRef, useState } from 'react'

// Screenshot with real loading and error states: a quiet placeholder while it
// loads, a readable message if the file fails, and a fade in once decoded.
export function Shot({ src, width, height, alt, className = '', eager = false }) {
  const imgRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    // A cached image can finish before React attaches onLoad.
    const img = imgRef.current
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error')
  }, [src])

  return (
    <span className={`media-frame shot ${className}`.trim()} data-status={status}>
      <img
        ref={imgRef}
        src={src}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        className={status === 'loaded' ? 'is-loaded' : undefined}
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
      />
      {status === 'loading' ? (
        <span className="media-frame__state" aria-hidden="true">
          Loading screenshot
        </span>
      ) : null}
      {status === 'error' ? <span className="media-frame__state">Screenshot could not load</span> : null}
    </span>
  )
}
