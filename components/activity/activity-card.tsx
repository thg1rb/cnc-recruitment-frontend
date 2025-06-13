'use client';

import { Card, Image } from '@nextui-org/react';
import ScaleUpIcon from '../icon';
import React, { useState } from 'react';
import { ActivityCardProps } from '@/type/Activity';

export default function ActivityCard({ index, activity }: ActivityCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      key={index}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className='rounded-lg cursor-pointer overflow-hidden hover:shadow-sm transition-all hover:scale-95'
    >
      <div className='p-0'>
        <Image
          alt={activity.title}
          className='w-full rounded-xl object-cover h-[200px]'
          src={activity.image}
          width='100%'
        />
      </div>
      <div className='flex flex-col items-start p-4'>
        <div className='w-full flex items-end justify-between'>
          <div className='flex flex-col gap-y-2 items-start'>
            <p className='text-md lg:text-lg text-left font-bold'>
              {activity.title}
            </p>
            <p className='text-default-500 text-xs lg:text-sm'>{activity.date}</p>
          </div>
          <ScaleUpIcon isHovered={isHovered} />
        </div>
      </div>
    </Card>
  );
}
