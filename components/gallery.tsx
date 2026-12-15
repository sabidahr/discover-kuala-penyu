'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'

type Photo = {
  src: string
  alt: string
  caption: string
  place: string
  tile: string
}

const photos: Photo[] = [
  {
    src: '/images/gallery-sandbar.png',
    alt: 'Aerial view of a thin white sand spit curving into turquoise sea beside a jungle-covered island',
    caption: 'The sand spit at low tide',
    place: 'Sand Spit Island, Pulau Tiga Park',
    tile: 'col-span-2 row-span-2',
  },
  {
    src: '/images/gallery-fireflies.png',
    alt: 'Thousands of fireflies glowing on mangrove trees along a dark river at night',
    caption: 'Fireflies after dark',
    place: 'Klias wetlands',
    tile: 'row-span-2',
  },
  {
    src: '/images/gallery-jetty.png',
    alt: 'Colourful wooden fishing boats moored at a village jetty at dawn',
    caption: 'Boats home at first light',
    place: 'Kuala Penyu jetty',
    tile: '',
  },
  {
    src: '/images/gallery-sago.png',
    alt: 'Hands kneading grated sago pith in a wooden trough to extract starch',
    caption: 'Sago, made by hand',
    place: 'Dusun Tatana village',
    tile: '',
  },
  {
    src: '/images/gallery-kaamatan.png',
    alt: 'Dusun dancers in black and gold costumes performing the sumazau at a harvest festival',
    caption: 'Sumazau at Kaamatan',
    place: 'Harvest festival, May',
    tile: 'col-span-2',
  },
  {
    src: '/images/village.png',
    alt: 'Wooden stilt houses in a quiet coastal village surrounded by palms',
    caption: 'Village life on stilts',
    place: 'Kampung Kuala Penyu',
    tile: 'col-span-2',
  },
]

export function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState(0)

  const open = (index: number) => {
    setActive(index)
    dialogRef.current?.showModal()
  }

  const close = () => dialogRef.current?.close()

  const step = (delta: number) =>
    setActive((i) => (i + delta + photos.length) % photos.length)

  const current = photos[active]

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="scroll-mt-8 bg-background"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            id="gallery-title"
            className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl"
          >
            Postcards from the coast
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Tide flats, fishing boats, festival drums and fireflies. Tap any photo to see it
            full size.
          </p>
        </div>

        <ul className="grid auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4 md:gap-4">
          {photos.map((photo, index) => (
            <li key={photo.src} className={cn('min-h-0', photo.tile)}>
              <button
                type="button"
                onClick={() => open(index)}
                className="group relative block size-full overflow-hidden rounded-2xl bg-deep text-left text-deep-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-deep/80 via-deep/0 to-deep/0 opacity-90 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-0.5 p-4 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
                  <span className="font-display text-base font-semibold leading-tight md:text-lg">
                    {photo.caption}
                  </span>
                  <span className="text-xs text-deep-foreground/80">{photo.place}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-deep-foreground backdrop:bg-deep/95 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-dvh w-screen flex-col items-center justify-center gap-4 p-4 md:p-10">
          <div className="flex w-full max-w-5xl items-center justify-between gap-4">
            <p className="text-sm text-deep-foreground/70" aria-live="polite">
              {active + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              className="inline-flex size-10 items-center justify-center rounded-full bg-deep-foreground/10 transition-colors hover:bg-deep-foreground/20"
            >
              <X className="size-5" aria-hidden />
              <span className="sr-only">Close photo viewer</span>
            </button>
          </div>

          <figure className="flex min-h-0 w-full max-w-5xl flex-1 flex-col gap-4">
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl">
              <Image
                key={current.src}
                src={current.src}
                alt={current.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="flex flex-col gap-1 text-center">
              <span className="font-display text-xl font-semibold">{current.caption}</span>
              <span className="text-sm text-accent">{current.place}</span>
            </figcaption>
          </figure>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => step(-1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-deep-foreground/25 transition-colors hover:bg-deep-foreground/10"
            >
              <ChevronLeft className="size-5" aria-hidden />
              <span className="sr-only">Previous photo</span>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              className="inline-flex size-11 items-center justify-center rounded-full border border-deep-foreground/25 transition-colors hover:bg-deep-foreground/10"
            >
              <ChevronRight className="size-5" aria-hidden />
              <span className="sr-only">Next photo</span>
            </button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
