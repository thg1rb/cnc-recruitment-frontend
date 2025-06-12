import React from 'react';
import ActivityList from '@/components/activity/activity-list';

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
    <div className='max-w-[1032px] m-auto flex flex-col gap-y-[64px]'>
      {/* TODO: Nest เอามาแปะไว้ตรงนี้นะ */}
      <ActivityList
        title={'งานประชุมและกิจกรรมระดับนานาชาติ'}
        activities={conferenceActivities}
      />
      <div className='border-b border-gray-300 lg:border-none'></div>
      <ActivityList
        title={'งานประชุมและกิจกรรมระดับนานาชาติ'}
        activities={competitionActivities}
      />
      <div className='border-b border-gray-300 lg:border-none'></div>
      <ActivityList
        title={'งานประชุมและกิจกรรมระดับนานาชาติ'}
        activities={sessionActivities}
      />
    </div>
  );
}
