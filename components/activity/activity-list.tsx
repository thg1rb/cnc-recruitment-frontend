'use client';

import React, { useState } from 'react';
import ActivityCard from './activity-card';

interface ActivityListProps {
  title: string;
  activities: {
    title: string;
    date: string;
    image: string;
  }[];
}

export default function ActivityList({ title, activities }: ActivityListProps) {
  const [isClicked, setIsClicked] = useState(false);

  return (
    <div className='flex flex-col gap-y-[30px] lg:gap-y-[40px]'>
      <div className='flex flex-col md:flex-row gap-y-2 justify-between items-center'>
        <p className='text-[24px] lg:text-[28px] text-center font-bold'>{title}</p>
        <button
          className={`px-5 py-2 text-[12px] lg:text-[16px] rounded-full border-solid border-2 transition-all hover:scale-90 ${
            isClicked
              ? 'bg-black text-white border-black'
              : 'border-black hover:bg-[#CDCDCD]'
          }`}
          onClick={() => {
            setIsClicked(true);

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
            item={activity}
          />
        ))}
      </div>
    </div>
  );
}
