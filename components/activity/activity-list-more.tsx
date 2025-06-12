'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';
import { ActivityMore } from '@/type/ActivityMore';


export default function ActivityListMore({ activities }: { activities: ActivityMore[] }) {
  return (
    <div className='flex flex-wrap'>
      {activities.map((activity: ActivityMore, index: number) => (
        <div className=' basis-1/3 max-w-1/3 p-3'>
          <ActivityCard
            key={index}
            index={index}
            item={activity}
          />
        </div>
      ))}
    </div>
  );
}
