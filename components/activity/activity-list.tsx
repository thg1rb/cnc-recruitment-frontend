'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';
import { ActivityListProps } from '@/type/Activity';
import { useRouter } from 'next/navigation';

export default function ActivityList({ title, activityKey, activities, setUpActivity, togglePopup }: ActivityListProps) {
  const router = useRouter();
  const [isClicked, setIsClicked] = useState(false);

  return (
    <div className='flex flex-col gap-y-[30px] lg:gap-y-[40px]'>
      <div className='flex flex-col md:flex-row gap-y-2 justify-between items-center'>
        <p className='text-[24px] lg:text-[28px] text-center font-bold'>{title}</p>
        <button
          className={`px-5 py-2 text-[12px] lg:text-[16px] rounded-full border-solid border-2 transition-all hover:scale-90 ${isClicked
            ? 'bg-black text-white border-black'
            : 'border-black hover:bg-[#CDCDCD]'
            }`}
          onClick={() => {
            setIsClicked(true);
            router.push(`/activity-more/${activityKey}`);
            setTimeout(() => setIsClicked(false), 1000);
          }}
        >
          ดูเพิ่มเติม
        </button>
      </div>
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {activities.slice(0, 3).map((activity, index) => (
          <ActivityCard
            key={index}
            index={index}
            activity={activity}
            setUpActivity={setUpActivity}
            togglePopup={togglePopup}
          />
        ))}
      </div>
    </div>
  );
}
