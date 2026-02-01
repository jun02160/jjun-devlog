export type TagGroup = {
  [category: string]: string[]
}

const tagGroups: TagGroup = {
  Development: ['next-js', 'tailwind', 'code', 'github', 'math', 'ols', 'markdown'],
  Features: ['features', 'feature', 'guide', 'images', 'multi-author'],
  Life: ['holiday', 'canada', 'hello'],
  Writings: ['writings', 'book', 'reflection'],
}

export default tagGroups
