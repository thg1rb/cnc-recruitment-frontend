'use client';

import { Card, Image } from '@nextui-org/react';
import MaximizeIcon from '../icon';
import React, { useState } from 'react';
import { ActivityCardProps } from '@/type/Activity';
import AcitvityPopup from './activity-popup';

export default function ActivityCard({ index, activity, setUpActivity, togglePopup }: ActivityCardProps) {
  const [isCardHovered, setIsCardHovered] = useState(false);

  return (
    <button
      key={index}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
      onClick={() => {
        setUpActivity(activity)
        togglePopup()
      }}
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
      <div className='flex flex-row lg:flex-col justify-between gap-2 p-4'>
        <div className='flex flex-col gap-y-1 overflow-hidden'>
          <p className='text-md lg:text-lg text-left font-bold truncate'>
            {activity.title}
          </p>
          <p className='text-default-500 text-xs lg:text-sm text-left'>
            {activity.date}
          </p>
        </div>
        <div className='self-end'>
          <MaximizeIcon isHovered={isCardHovered} />
        </div>
      </div>
    </button>
  );
}
