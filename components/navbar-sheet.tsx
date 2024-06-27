import { cn } from '@/lib/utils';
import * as React from 'react';

import { NavigationMenuLink } from './ui/navigation-menu';

const components: { title: string; href: string }[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Threads',
    href: '/',
  },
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
    href: '/',
  },
  {
    title: 'Sign In',
    href: '/',
  },
  {
    title: 'Sign Up',
    href: '/',
  },
];

export function NavbarSheet() {
  return (
    <div className='md:hidden lg:hidden min-w-full'>
      <ul className='grid gap-1 p-2 w-full py-[14px] sm:px-[48px] md:px-[70px] px-[25px]'>
        {components.map((component) => (
          <ListItem
            key={component.title}
            title={component.title}
            href={component.href}
          />
        ))}
      </ul>
    </div>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<'a'>,
  React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline  outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className='text-sm leading-none font-normal'>
            {title}
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = 'ListItem';
