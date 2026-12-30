'use client'

import { useState } from 'react'

const labels = {
  en: 'Play video',
  fr: 'Lire la vidéo',
}

// YouTube's player is about a megabyte of script, so only the poster loads
// with the page. The player takes its place on click. In feed readers and
// without JavaScript it stays a plain link to the video.
export default function VideoEmbed({
  id,
  title,
  locale = 'en',
}: {
  id: string
  title: string
  locale?: 'en' | 'fr'
}) {
  let [playing, setPlaying] = useState(false)

  return (
    <div className="not-prose relative my-10 aspect-video w-full overflow-hidden rounded-3xl bg-zinc-900">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          ref={(frame) => frame?.focus()}
        />
      ) : (
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          onClick={(event) => {
            // Leave "open in a new tab" clicks alone
            if (event.metaKey || event.ctrlKey || event.shiftKey) return
            event.preventDefault()
            setPlaying(true)
          }}
          aria-label={`${labels[locale]}: ${title}`}
          className="group absolute inset-0 block focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`}
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-900/80 text-white transition group-hover:bg-zinc-900">
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="ml-1 h-7 w-7"
              >
                <path d="M7 4.5v15l12.5-7.5L7 4.5Z" />
              </svg>
            </span>
          </span>
        </a>
      )}
    </div>
  )
}
