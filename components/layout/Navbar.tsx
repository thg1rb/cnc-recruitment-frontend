'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import { ModeToggle } from '../shared/mode';
import { NavbarSheet } from '../navbar-sheet';

import { HamburgerMenuIcon, Cross1Icon } from '@radix-ui/react-icons';

const components: { title: string; href: string }[] = [
  {
    title: 'CNCx',
    href: '/',
  },
  {
    title: 'Members',
    href: '/',
  },
  {
    title: 'Awards',
    href: '/',
  },
  {
    title: 'Contact',
    href: '/contact',
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className='w-full bg-slate-700'>
      <NavigationMenu className='py-[10px] sm:px-[48px] md:px-[70px] px-[25px]'>
        <NavigationMenuList>
          <NavigationMenuItem className='flex items-center'>
            <Link href='/'>
              <Image
                src='/image/cncLogo.svg'
                width={64}
                height={47}
                priority
                alt='logo'
              />
            </Link>
            <Link
              href='/'
              legacyBehavior
              passHref
            >
              <NavigationMenuLink className='group inline-flex h-9 w-max items-center justify-center rounded-md px-3 pl-[10px] py-2 text-sm font-light transition-colors'>
                CNC Lab
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <div className='hidden md:flex'>
            <NavigationMenuItem>
              <Link
                href='/'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Home</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link
                href='/'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Threads</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>About us</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className='grid p-2 md:w-[200px] lg:w-[180px] lg:grid-cols-1'>
                  {components.map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={component.href}
                    ></ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </div>
        </NavigationMenuList>
        <div className='hidden md:block'>
          <NavigationMenuItem className='flex gap-2'>
            <Button
              asChild
              variant={'outline'}
            >
              <Link href='/'>Sign In</Link>
            </Button>
            <Button asChild>
              <Link href='/'>Sign Up</Link>
            </Button>
            <ModeToggle />
          </NavigationMenuItem>
        </div>
        <div className='md:hidden'>
          <NavigationMenuItem className='flex'>
            <ModeToggle />
            <Button
              variant='ghost'
              size='icon'
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <Cross1Icon className='h-[1.2rem] w-[1.2rem]' /> : <HamburgerMenuIcon className='h-[1.2rem] w-[1.2rem]' />}
            </Button>
          </NavigationMenuItem>
        </div>
      </NavigationMenu>
      <NavigationMenu className='top-[58px] z-0'>{isOpen ? <NavbarSheet /> : <div></div>}</NavigationMenu>
    </div>
  );
}

const ListItem = React.forwardRef<React.ElementRef<'a'>, React.ComponentPropsWithoutRef<'a'>>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className='text-sm leading-none font-light'>{title}</div>
          <p className='line-clamp-2 text-sm leading-snug text-muted-foreground'>{children}</p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';
