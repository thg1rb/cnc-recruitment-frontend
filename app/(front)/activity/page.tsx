'use client'
import React, { useState } from 'react';
import ActivityList from '@/components/activity/activity-list';
import ImageSlider from '@/components/activity/ImageSlider';
import Footer from '@/components/layout/footer';
import Image from 'next/image';
import {
  conferenceActivities,
  competitionActivities,
  sessionActivities,
  allActivities,
} from '@/data/activities';
import { Activity } from '@/type/ActivityMore';
import AcitvityPopup from '@/components/activity/activity-popup';

export default function ActivityPage() {
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false)
  const [activity, setActivity] = useState<Activity | null>(null)

  const setUpActivity = (value: Activity) => {
    setActivity(value)
  }
  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  return (
    <div className='h-full w-full relative overflow-hidden pt-[5.8rem]'>
      <div className='z-10 relative max-w-[1032px] m-auto flex flex-col gap-y-[32px] px-[30px] lg:px-0'>
        <div className='flex flex-col gap-y-[20px] lg:ap-y-[40px]'>
          <p className='text-[40px] lg:text-[60px] text-center lg:text-left font-bold'>
            ผลงานและกิจกรรมของพวกเรา <span className='text-blue-400'>CNC</span>
          </p>
          <ImageSlider sliderDataArray={allActivities} setUpActivity={setUpActivity} togglePopup={togglePopup} />
        </div>
        <ActivityList
          title={'งานประชุมและกิจกรรมระดับนานาชาติ'}
          activityKey={'conferences'}
          activities={conferenceActivities}
          togglePopup={togglePopup}
          setUpActivity={setUpActivity}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <ActivityList
          title={'การแข่งขันและแฮกกาธอน'}
          activityKey={'competitions'}
          activities={competitionActivities}
          togglePopup={togglePopup}
          setUpActivity={setUpActivity}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <ActivityList
          title={'เซสชั่นการสอนและกิจกรรมอื่นๆ'}
          activityKey={'sessions'}
          activities={sessionActivities}
          togglePopup={togglePopup}
          setUpActivity={setUpActivity}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <Footer />
      </div>
      <AcitvityPopup activity={activity} togglePopup={togglePopup} isPopupOpen={isPopupOpen} />
      <div>
        <Image
          src={'/image/activity-more/cloud.png'}
          alt='Cloud'
          width={500}
          height={269}
          className='z-0 absolute -left-[150px] top-[307px] animate-floatX'
        />
        <Image
          src={'/image/activity-more/cloud.png'}
          alt='Cloud'
          width={288}
          height={155}
          className='z-0 absolute left-[173px] top-[62px] animate-floatX'
        />
        <Image
          src={'/image/activity-more/cloud.png'}
          alt='Cloud'
          width={560}
          height={253}
          className='z-0 absolute -right-[173px] top-[45px] animate-floatX'
        />
        <Image
          src={'/image/activity-more/cloud.png'}
          alt='Cloud'
          width={383}
          height={173}
          className='z-0 absolute left-[1010px] top-[518px] animate-floatX'
        />
      </div>
    </div>
  );
}
