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

export default function Footer() {
  return (
    <div className='flex flex-col w-full items-center lg:mt-20 mb-10'>
      <a href='/'>
        <Image
          src='/image/cnclogo.png'
          width={64}
          height={47}
          priority
          alt='logo'
        />
      </a>
      <Button variant='link' className='text-sm lg:text-base'>Privacy Policy</Button>
      <p className='text-xs lg:text-sm text-center text-gray-700'>
        ห้องปฏิบัติการและวิจัยสังกัดภาควิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์
        มหาวิทยาลัยเกษตรศาสตร์ บางเขน
      </p>
    </div>
  );
}
