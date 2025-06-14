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
import { MenuIcon } from '../icon';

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
    <div className='w-full '>
      <NavigationMenu className='py-[10px] sm:px-[48px] md:px-[70px] px-[25px]'>
        <div className='flex items-center'>
          <NavigationMenuList>
            <NavigationMenuItem className='flex mr-3'>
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
            <button className='md:hidden hover:scale-90 transition-all ' onClick={() => {
              setIsOpen(!isOpen)
            }}>
              <MenuIcon />
            </button>
            <div className='hidden md:flex items-center'>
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
                  <NavigationMenuLink className={navigationMenuTriggerStyle()}>ผลงานและกิจกรรม</NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <Link
                  href='/professors'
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
        </div>
        <div className='flex items-center'>
          <button className='rounded-full border-black border-[1px] py-[11px] px-[22px] font-[400] text-[16px] hover:scale-90 transition-all hover:bg-black hover:text-white'>
            <Link href="/home#contact">
              ติดต่อเรา
            </Link>
          </button>
        </div>

      </NavigationMenu>
      {/* <NavigationMenu className='top-[58px] z-0 opacity-0'>{isOpen ? <NavbarSheet /> : <div></div>}</NavigationMenu> */}
      <NavigationMenu>
        <div className={`  flex justify-center items-center transition-all fixed top-[99px] left-[20px] right-[20px] text-white rounded-md backdrop-blur-lg  bg-black/70 p-5 md:hidden ${isOpen ? "opacity-100 scale-100" : "scale-90 opacity-0 pointer-events-none"}`}>
          <button className='flex flex-col items-center justify-center gap-5 list-none' onClick={() => {
            setIsOpen(!isOpen)
          }}>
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
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>ผลงาน/กิจกรรม</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link
                href='/professors'
                legacyBehavior
                passHref
              >
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>อาจารย์ประจำห้องปฏิบัติการ</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </button>
        </div>
      </NavigationMenu>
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
