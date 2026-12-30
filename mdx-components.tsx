import Image, { type ImageProps } from 'next/image'
import { type MDXComponents } from 'mdx/types'

import { proseImageSizes } from '@/lib/images'

// Section headings carry a # that links to them. It is a mouse shortcut for
// copying the address, so keyboards and screen readers skip it.
function sectionHeading(Tag: 'h2' | 'h3') {
  return function SectionHeading({
    id,
    children,
    className = '',
    ...props
  }: React.ComponentPropsWithoutRef<'h2'>) {
    // The footnotes title is hidden, so it gets no link
    let linked = id && !className.includes('sr-only')

    return (
      <Tag id={id} className={`group ${className}`} {...props}>
        {children}
        {linked && (
          <a
            href={`#${id}`}
            aria-hidden="true"
            tabIndex={-1}
            className="ml-2 no-underline opacity-0 transition-opacity group-hover:opacity-100 before:content-['#']"
          />
        )}
      </Tag>
    )
  }
}

export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
    h2: sectionHeading('h2'),
    h3: sectionHeading('h3'),
    // Wide tables scroll on their own instead of widening the page on phones
    table: (props: React.ComponentPropsWithoutRef<'table'>) => (
      <div className="overflow-x-auto">
        <table {...props} />
      </div>
    ),
    Image: ({ alt, ...props }: ImageProps) => (
      <Image alt={alt} sizes={proseImageSizes} {...props} />
    ),
    // Eager images become preload hints, which run as soon as a page that
    // links to the article is prefetched
    img: ({ alt, ...props }: React.ComponentPropsWithoutRef<'img'>) => (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={alt} loading="lazy" {...props} />
    ),
  }
}
