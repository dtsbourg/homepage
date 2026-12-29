import Image, { type ImageProps } from 'next/image'
import { type MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents) {
  return {
    ...components,
    // Wide tables scroll on their own instead of widening the page on phones
    table: (props: React.ComponentPropsWithoutRef<'table'>) => (
      <div className="overflow-x-auto">
        <table {...props} />
      </div>
    ),
    Image: ({ alt, ...props }: ImageProps) => <Image alt={alt} {...props} />,
  }
}
