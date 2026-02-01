'use client'

import Image from 'next/image'
import Link from 'next/link'
import siteMetadata from '@/data/siteMetadata'
import SocialIcon from '@/components/social-icons'

export default function ProfileCard() {
  return (
    <div className="from-primary/5 to-accent/5 relative overflow-hidden rounded-2xl bg-gradient-to-br via-transparent p-6">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="bg-primary/20 absolute -top-4 -right-4 h-24 w-24 rounded-full blur-2xl" />
        <div className="bg-accent/20 absolute -bottom-4 -left-4 h-20 w-20 rounded-full blur-2xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <Link href="/about" className="group">
          <div className="relative">
            <Image
              src="/static/images/avatar.jpg"
              alt={siteMetadata.author}
              width={80}
              height={80}
              className="ring-border group-hover:ring-primary group-hover:ring-offset-background rounded-full ring-2 transition-all group-hover:ring-offset-2"
            />
            <div className="border-background absolute -right-1 -bottom-1 h-5 w-5 rounded-full border-2 bg-green-500" />
          </div>
        </Link>

        <div className="mt-4 space-y-1">
          <h3 className="text-lg font-bold">{siteMetadata.author}</h3>
          <p className="text-muted-foreground text-sm">{siteMetadata.description}</p>
        </div>

        {/* Social Icons */}
        <div className="mt-4 flex items-center gap-2">
          <SocialIcon kind="github" href={siteMetadata.github} size={5} />
          <SocialIcon kind="mail" href={`mailto:${siteMetadata.email}`} size={5} />
          {siteMetadata.linkedin && (
            <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
          )}
        </div>
      </div>
    </div>
  )
}
