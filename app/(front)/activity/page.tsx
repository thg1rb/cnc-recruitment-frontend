import React from 'react';
import ActivityList from '@/components/activity/activity-list';
import ImageSlider from '@/components/activity/ImageSlider';
import Footer from '@/components/layout/footer';
import Image from 'next/image';

const conferenceActivities = [
  {
    title: 'IPv6 Certification Workshop Thailand',
    date: '30/05/2568',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'BKKIX Peering Forum 2025',
    date: '22/05/2025',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'Workshop Internet Censorship Measurement',
    date: '21/05/2556',
    img: '/image/activity/activity1.jpg',
  },
];

const competitionActivities = [
  {
    title: 'IPv6 Certification Workshop Thailand',
    date: '30/05/2568',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'BKKIX Peering Forum 2025',
    date: '22/05/2025',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'Workshop Internet Censorship Measurement',
    date: '21/05/2556',
    img: '/image/activity/activity1.jpg',
  },
];

const sessionActivities = [
  {
    title: 'IPv6 Certification Workshop Thailand',
    date: '30/05/2568',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'BKKIX Peering Forum 2025',
    date: '22/05/2025',
    img: '/image/activity/activity1.jpg',
  },
  {
    title: 'Workshop Internet Censorship Measurement',
    date: '21/05/2556',
    img: '/image/activity/activity1.jpg',
  },
];

const allActivities = [
  ...conferenceActivities,
  ...competitionActivities,
  ...sessionActivities,
];

export default function ActivityPage() {
  return (
    <div>
      <div className='z-50 relative max-w-[1032px] m-auto flex flex-col gap-y-[32px]'>
        <div className='flex flex-col gap-y-[20px] lg:ap-y-[40px]'>
          <p className='text-[40px] lg:text-[60px] text-center lg:text-left font-bold'>
            ผลงานและกิจกรรมของพวกเรา <span className='text-blue-400'>CNC</span>
          </p>
          <ImageSlider />
        </div>
        <ActivityList
          title={'งานประชุมและกิจกรรมระดับนานาชาติ'}
          activities={conferenceActivities}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <ActivityList
          title={'การแข่งขันและแฮกกาธอน'}
          activities={competitionActivities}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <ActivityList
          title={'เซสชั่นการสอนและกิจกรรมอื่นๆ'}
          activities={sessionActivities}
        />
        <div className='border-b border-gray-300 lg:border-none'></div>
        <Footer />
      </div>
      <Image
        src={'/image/activity-more/cloud.png'}
        alt='Cloud'
        width={500}
        height={269}
        className='z-0 absolute -left-[150px] top-[307px]'
      />
      <Image
        src={'/image/activity-more/cloud.png'}
        alt='Cloud'
        width={288}
        height={155}
        className='z-0 absolute left-[300px] top-[62px]'
      />
      <Image
        src={'/image/activity-more/cloud.png'}
        alt='Cloud'
        width={560}
        height={253}
        className='z-0 absolute -right-[173px] top-[45px]'
      />
      <Image
        src={'/image/activity-more/cloud.png'}
        alt='Cloud'
        width={383}
        height={173}
        className='z-0 absolute left-[1250px] top-[518px]'
      />
    </div>
  );
}
