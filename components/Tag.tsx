import Link from 'next/link'
import { slug } from 'github-slugger'
import { Badge } from './ui/badge'

interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link href={`/tags/${slug(text)}`}>
      <Badge
        variant="secondary"
        className="mr-3 px-3 py-1 text-sm font-medium uppercase transition-transform hover:scale-105"
      >
        {text.split(' ').join('-')}
      </Badge>
    </Link>
  )
}

export default Tag
