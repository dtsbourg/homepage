/** @type {import('prettier').Options} */
module.exports = {
  singleQuote: true,
  semi: false,
  plugins: ['prettier-plugin-tailwindcss'],
  tailwindStylesheet: './src/styles/tailwind.css',
  overrides: [
    {
      files: ['*.md', '*.mdx'],
      options: {
        // Wrap prose to avoid single long lines in articles.
        proseWrap: 'always',
        printWidth: 100,
      },
    },
  ],
}
