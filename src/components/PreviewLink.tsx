import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

type PreviewLinkProps = {
  href: string
  image: string
  label: string
  children: ReactNode
}

export default function PreviewLink({ href, image, label, children }: PreviewLinkProps) {
  const anchor = useRef<HTMLAnchorElement>(null)
  const id = useId()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const [position, setPosition] = useState({ left: 0, top: 0, width: 360 })
  const open = (hovered || focused) && !dismissed

  const placePreview = (pointer?: { x: number; y: number }) => {
    if (!anchor.current) return
    const rect = anchor.current.getBoundingClientRect()
    const width = Math.min(360, window.innerWidth - 32)
    const height = width * 9 / 16 + 16
    const x = pointer ? pointer.x + 12 : rect.left
    const y = pointer ? pointer.y + 12 : rect.bottom
    const left = Math.max(16, Math.min(x, window.innerWidth - width - 16))
    const top = y + height + 12 <= window.innerHeight
      ? y
      : Math.max(8, (pointer?.y ?? rect.top) - height - 12)
    setPosition({ left, top, width })
  }

  useEffect(() => {
    if (!open) return
    const dismiss = () => setDismissed(true)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('scroll', dismiss, true)
    window.addEventListener('resize', dismiss)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('scroll', dismiss, true)
      window.removeEventListener('resize', dismiss)
    }
  }, [open])

  return (
    <span
      className="preview-link"
      onPointerEnter={(event) => {
        if (event.pointerType === 'touch') return
        placePreview({ x: event.clientX, y: event.clientY })
        setDismissed(false)
        setHovered(true)
      }}
      onPointerMove={(event) => {
        if (event.pointerType === 'touch') return
        placePreview({ x: event.clientX, y: event.clientY })
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <a
        ref={anchor}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-describedby={open ? id : undefined}
        onFocus={() => { placePreview(); setDismissed(false); setFocused(true) }}
        onBlur={() => setFocused(false)}
      >
        {children}
      </a>
      {open && (
        <span id={id} role="tooltip" className="link-preview" style={position}>
          <span className="link-preview-card">
            <img src={image} alt={`Snapshot of ${label}`} width="1200" height="675" />
          </span>
        </span>
      )}
    </span>
  )
}
