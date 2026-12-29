import Image, { type ImageProps } from 'next/image'
import { type MDXComponents } from 'mdx/types'

import { proseImageSizes } from '@/lib/images'

export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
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
