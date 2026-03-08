'use client'

import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'
import { CommandMenu } from './CommandMenu'
import { useState } from 'react'

const Header = () => {
  let headerClass =
    'flex items-center w-full bg-background justify-between py-4 border-b border-border'
  if (siteMetadata.stickyNav) {
    headerClass += ' sticky top-0 z-50 bg-background/95 backdrop-blur-sm'
  }
  const [open, setOpen] = useState(false)

  return (
    <header className={headerClass}>
      <Link href="/" aria-label={siteMetadata.headerTitle}>
        <div className="flex items-center justify-between">
          <div className="mr-3">
            <Logo />
          </div>
          {typeof siteMetadata.headerTitle === 'string' ? (
            <div className="hidden text-2xl font-semibold lg:block">{siteMetadata.headerTitle}</div>
          ) : (
            siteMetadata.headerTitle
          )}
        </div>
      </Link>
      <div className="flex items-center space-x-2 leading-5 sm:-mr-6 sm:space-x-4 md:space-x-6">
        <div className="no-scrollbar hidden max-w-40 items-center gap-x-4 overflow-x-auto sm:flex md:max-w-72 lg:max-w-96">
          {headerNavLinks
            .filter((link) => link.href !== '/')
            .map((link) => (
              <Link
                key={link.title}
                href={link.href}
                className="hover:text-primary-500 dark:hover:text-primary-400 m-1 font-medium text-gray-900 dark:text-gray-100"
              >
                {link.title}
              </Link>
            ))}
        </div>
        <div className="hidden lg:block">
          <SearchButton setOpen={setOpen} />
        </div>
        <ThemeSwitch />
        <MobileNav />
      </div>
      <CommandMenu open={open} setOpen={setOpen} />
    </header>
  )
}

export default Header
