'use client';

import { Card, Image } from '@nextui-org/react';
import MaximizeIcon from '../icon';
import React, { useState } from 'react';
import { ActivityCardProps } from '@/type/Activity';

export default function ActivityCard({ index, activity }: ActivityCardProps) {
  const [isCardHovered, setIsCardHovered] = useState(false);

  return (
    <div
      key={index}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      onClick={() => console.log("Hello")}
      className='rounded-lg cursor-pointer overflow-hidden hover:shadow-md transition-all hover:scale-95'
    >
      <div className='p-0'>
        <Image
          alt={activity.title}
          className='w-full rounded-xl object-cover h-[200px]'
          src={activity.image}
          width='100%'
        />
      </div>
      <div className='flex flex-row lg:flex-col justify-between gap-y-2 p-4'>
        <div className='flex flex-col gap-y-1'>
          <p className='text-md lg:text-lg text-left font-bold truncate w-full max-w-[200px] lg:max-w-max'>
            {activity.title}
          </p>
          <p className='text-default-500 text-xs lg:text-sm'>
            {activity.date}
          </p>
        </div>
        <div className='self-end'>
          <MaximizeIcon isHovered={isCardHovered} />
        </div>
      </div>
    </div>
  );
}
