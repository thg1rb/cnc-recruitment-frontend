'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';
import { Activity } from '@/type/ActivityMore';

export default function ActivityListMore({ activities, setUpActivity, togglePopup }: { activities: Activity[], setUpActivity: (value: Activity) => void, togglePopup: () => void }) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
      {activities.map((activity: Activity, index: number) => (
        <ActivityCard
          key={index}
          index={index}
          activity={activity}
          setUpActivity={setUpActivity}
          togglePopup={togglePopup}
        />
      ))}
    </div>
  );
}
