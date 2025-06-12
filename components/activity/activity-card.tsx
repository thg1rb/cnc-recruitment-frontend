'use client';

import { Card, CardBody, CardFooter, Image } from '@nextui-org/react';
import ScaleUpIcon from './activity-icon';
import React, { useState } from 'react';
import Link from 'next/link';

interface ActivityCardProps {
  index: number;
  item: {
    title: string;
    date: string;
    img: string;
  };
}

export default function ActivityCard({ index, item }: ActivityCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card
      key={index}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      shadow='sm'
      className='rounded-lg cursor-pointer overflow-hidden hover:shadow-sm transition-all hover:scale-95'
    >
      <CardBody className='p-0'>
        <Image
          alt={item.title}
          className='w-full rounded-xl object-cover h-[200px]'
          radius='none'
          src={item.img}
          width='100%'
        />
      </CardBody>
      <CardFooter className='flex flex-col items-start p-4'>
        <div className='w-full flex items-end justify-between'>
          <div className='flex flex-col gap-y-2 items-start'>
            <p className='text-md lg:text-lg text-left font-bold'>
              {item.title}
            </p>
            <p className='text-default-500 text-xs lg:text-sm'>{item.date}</p>
          </div>
          <ScaleUpIcon isHovered={isHovered} />
        </div>
      </CardFooter>
    </Card>
  );
}
