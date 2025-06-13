'use client';
import ActivityListMore from '@/components/activity/activity-list-more';
import AcitvityPopup from '@/components/activity/activity-popup';
import ImageSlider from '@/components/activity/ImageSlider';
import { BackIcon } from '@/components/icon';
import Footer from '@/components/layout/footer';
import {
  competitionActivities,
  conferenceActivities,
  sessionActivities,
} from '@/data/activities';
import { Activity } from '@/type/ActivityMore';
import Image from 'next/image';
import { notFound, useParams, useRouter } from 'next/navigation';
import { useState } from 'react';

const titles = {
  conferences: 'งานประชุมและกิจกรรมระดับนานาชาติ',
  competitions: 'การแข่งขันและแฮกกาธอน',
  sessions: 'เซสชั่นการสอนและกิจกรรมอื่นๆ',
};

const activityMap = {
  conferences: conferenceActivities,
  competitions: competitionActivities,
  sessions: sessionActivities,
};


export default function AcitivityMorePage() {
  const router = useRouter();
  const params = useParams();

  const [isHoveredIcon, setIsHoveredIcon] = useState<boolean>(false);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [activity, setActivity] = useState<Activity | null>(null);

  const setUpActivity = (value: Activity) => {
    setActivity(value)
  }
  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen)
  }

  const activityKey = decodeURIComponent(
    Array.isArray(params.activityKey) ? params.activityKey[0] : params.activityKey
  ) as 'conferences' | 'competitions' | 'sessions';

  const activities = activityMap[activityKey];
  const title = titles[activityKey] || '';

  return (!activityMap[activityKey]) ? notFound()
    : (
      <>
        <div className='h-full w-full relative overflow-hidden pt-[5.8rem]'>
          <div className='max-w-[1092px] mx-auto flex flex-col gap-y-[32px] overflow-x-hidden px-[30px]'>
            <div className='z-10 relative'>
              <p className='text-[64px] font-bold '>
                ผลงาน/กิจกรรมพวกเรา <span className='text-[#00A3F7]'>CNC</span>
              </p>
              <div className='flex gap-[24px] items-center mb-[32px] z-10'>
                <button className='hover:scale-90 transition-all' onMouseEnter={() => setIsHoveredIcon(true)} onMouseLeave={() => setIsHoveredIcon(false)} onClick={() => {
                  router.push('/activity')
                }}>
                  <BackIcon isHovered={isHoveredIcon} />
                </button>
                <p className='text-[28px] font-[600]'>{title}</p>
              </div>
              <ImageSlider sliderDataArray={activities} setUpActivity={setUpActivity} togglePopup={togglePopup} />
              <ActivityListMore activities={activities} setUpActivity={setUpActivity} togglePopup={togglePopup} />
            </div>
            <Footer />
          </div>
          <AcitvityPopup activity={activity} togglePopup={togglePopup} isPopupOpen={isPopupOpen} />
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
      </>
    );
}
