'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';
import { ActivityMore } from '@/type/ActivityMore';

export default function ActivityListMore({ activities }: { activities: ActivityMore[] }) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {activities.map((activity: ActivityMore, index: number) => (
          <ActivityCard
            key={index}
            index={index}
            activity={activity}
          />
      ))}
    </div>
  );
}
