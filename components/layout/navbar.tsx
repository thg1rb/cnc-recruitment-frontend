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
            <Link href='/home'>
              <Image
                src='/image/cnclogo.png'
                width={64}
                height={45}
                priority
                alt='logo'
              />
            </Link>
            {/* <Link
              href='/'
              legacyBehavior
              passHref
            >
              <NavigationMenuLink className='group inline-flex h-9 w-max font-normal items-center justify-center rounded-md px-3 pl-[10px] py-2 text-sm transition-colors'>
                CNC Lab
              </NavigationMenuLink>
            </Link> */}
          </NavigationMenuItem>
          <div className='hidden md:flex'>
            <NavigationMenuItem>
              <Link
                href='/home'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>เกี่ยวกับเรา</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link
                href='/activity'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>ผลงานเกี่ยวกับเรา</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link
                href='/home'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>อาจารย์ประจำห้องปฏิบัติการ</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            {/* <NavigationMenuItem>
              <Link
                href='/'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Threads</NavigationMenuLink>
              </Link>
            </NavigationMenuItem> */}
            {/* <NavigationMenuItem>
            <Link
                href='/members'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Members</NavigationMenuLink>
              </Link>

            </NavigationMenuItem> */}
            {/* <NavigationMenuItem>
            <Link
                href='/awards'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Awards</NavigationMenuLink>
              </Link>
            </NavigationMenuItem> */}
            {/* <NavigationMenuItem>
            <Link
                href='/contact'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Contact</NavigationMenuLink>
              </Link>

            </NavigationMenuItem> */}
          </div>
        </NavigationMenuList>
    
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
