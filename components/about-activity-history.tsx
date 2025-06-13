import Image from 'next/image'
import React from 'react'

import Chavarith from '@/public/image/Chavalit.jpeg';
import { ArrowRightIcon } from './icons/icon';

const Items = [
  {
    title: 'ACM SIGCOMM 2023 Conference',
    date: '10/12/2005',
    image: Chavarith
  },
  {
    title: 'The winner of Application Track ExxonMobil Bootcathon 2024',
    date: '10/12/2005',
    image: Chavarith
  },
  {
    title: 'VITAMIN CNC',
    date: '10/12/2005',
    image: Chavarith
  }
]

export default function AboutActivityHistory() {
  return (
    <div>
      <div className='flex justify-between gap-6'>
        <h1 className='text-4xl xl:text-6xl'>กิจกรรม <span className='text-[#00A3F7]'>CNC</span> <br /> ที่ผ่านมา</h1>
        <p className='w-[592px] text-lg xl:text-xl'>ที่ผ่านมาเราส่งเสริมให้นิสิตมีกระบวนการคิดวิเคราะห์และการบูรณาการ ศาสตร์วิทยาการคอมพิวเตอร์ ผ่านการทำกิจกรรมนอกบทเรียนต่างๆ การเข้าร่วมประกวด งานประชุมวิชาการ ตลอดจนกิจกรรมทั้งในประเทศ และต่างประเทศ</p>
      </div>
      <div className='mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {Items.map(item => (
          <div key={item.date} className='relative h-[500px] rounded-3xl overflow-hidden'>
            <div className='w-full h-full'>
              <Image className='w-full h-full object-cover' src={Chavarith} alt="Activity Image" />
            </div>
            <div className='absolute left-0 bottom-0 flex justify-between items-end gap-2 w-full p-4 bg-black/[.5] backdrop-blur-lg border-t border-[#111111]/[.15]'>
              <div className='flex flex-col justify-between'>
                <p className='w-full h-[56px] text-white text-xl font-bold overflow-hidden'>{item.title}</p>
                <p className='mt-1 text-white text-sm'>{item.date}</p>
              </div>
              <div>
                <div className='grid place-items-center size-[40px] text-white border border-white rounded-full'>
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
