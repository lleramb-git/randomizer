'use client'

interface MemeDisplayProps {
  url: string
  alt: string
}

export default function MemeDisplay({ url, alt }: MemeDisplayProps) {
  return (
    <div className="flex justify-center items-center my-4">
      <img
        src={url}
        alt={alt}
        className="max-h-48 rounded-xl shadow-lg object-contain"
        onError={(e) => {
          const target = e.currentTarget
          target.style.display = 'none'
          const fallback = target.nextElementSibling as HTMLElement
          if (fallback) fallback.style.display = 'block'
        }}
      />
      <span className="text-6xl hidden">🎉</span>
    </div>
  )
}
