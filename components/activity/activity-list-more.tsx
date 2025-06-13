'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';
import { ActivityMore } from '@/type/ActivityMore';

export default function ActivityListMore({ activities }: { activities: ActivityMore[] }) {
  return (
    <div className='flex flex-wrap'>
      {activities.map((activity: ActivityMore, index: number) => (
        <div className=' lg:basis-1/3 lg:max-w-1/3 p-3 sm:basis-1/2 sm:max-w-1/2 w-full'>
          <ActivityCard
            key={index}
            index={index}
            activity={activity}
          />
        </div>
      ))}
    </div>
  );
}
