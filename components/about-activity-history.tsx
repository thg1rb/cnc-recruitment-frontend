'use client';

import Image from 'next/image'
import React from 'react'

import Chavarith from '@/public/image/Chavalit.jpeg';
import { ArrowRightIcon } from './icons/icon';
import { useRouter } from 'next/navigation';

const Items = [
  {
    title: 'ACM SIGCOMM 2023 Conference',
    desc: 'เยอบีรายอมรับ บิ๊กโฮลวีตสโรชาคัตเอาต์ อัลมอนด์แกงค์นิรันดร์แคชเชียร์ซีเนียร์ แฟ็กซ์ สกรัมกาญจน์วอลล์ไวอากร้าสุริยยาตร์ อุปทานแพนด้า เรซิน คอนเทนเนอร์เกมส์ สุนทรีย์โอวัลตินฟลุกกรอบรูป ธุรกรรมวิก แอ็คชั่น ธุหร่ำแพนงเชิญว้าวเวิร์ลด์ศิลปากร มาร์เก็ตติ้งเวสต์สไตรค์เทวา เพียว แต๋วซาดิสต์เฝอวิน ดีพาร์ทเมนท์รีไซเคิลแผดเผา',
    date: '13/09/2566',
    image: '/image/activities/conferences/conference4.jpeg',
    route: '/activity-more/conferences'
  },
  {
    title: 'The winner of Application Track ExxonMobil Bootcathon 2024',
    desc: 'เยอบีรายอมรับ บิ๊กโฮลวีตสโรชาคัตเอาต์ อัลมอนด์แกงค์นิรันดร์แคชเชียร์ซีเนียร์ แฟ็กซ์ สกรัมกาญจน์วอลล์ไวอากร้าสุริยยาตร์ อุปทานแพนด้า เรซิน คอนเทนเนอร์เกมส์ สุนทรีย์โอวัลตินฟลุกกรอบรูป ธุรกรรมวิก แอ็คชั่น ธุหร่ำแพนงเชิญว้าวเวิร์ลด์ศิลปากร มาร์เก็ตติ้งเวสต์สไตรค์เทวา เพียว แต๋วซาดิสต์เฝอวิน ดีพาร์ทเมนท์รีไซเคิลแผดเผา',
    date: '22/05/2567',
    image: '/image/activities/competitions/competition2.png',
    route: '/activity-more/competitions'
  },
  {
    title: 'VITAMIN CNC',
    desc: 'เยอบีรายอมรับ บิ๊กโฮลวีตสโรชาคัตเอาต์ อัลมอนด์แกงค์นิรันดร์แคชเชียร์ซีเนียร์ แฟ็กซ์ สกรัมกาญจน์วอลล์ไวอากร้าสุริยยาตร์ อุปทานแพนด้า เรซิน คอนเทนเนอร์เกมส์ สุนทรีย์โอวัลตินฟลุกกรอบรูป ธุรกรรมวิก แอ็คชั่น ธุหร่ำแพนงเชิญว้าวเวิร์ลด์ศิลปากร มาร์เก็ตติ้งเวสต์สไตรค์เทวา เพียว แต๋วซาดิสต์เฝอวิน ดีพาร์ทเมนท์รีไซเคิลแผดเผา',
    date: '08/01/2568',
    image: '/image/activities/sessions/session1.jpeg',
    route: '/activity-more/sessions'
  },
]

export default function AboutActivityHistory() {
  const router = useRouter();
  return (
    <div>
      <div className='flex flex-col lg:flex-row justify-between items-center gap-6'>
        <p className='text-4xl xl:text-[64px] sm:text-[50px] text-[32px] lg:text-left text-center font-bold leading-normal'>กิจกรรม <span className='text-[#00A3F7]'>CNC</span> <br /> ที่ผ่านมา</p>
        <p className=' leading-relaxed md:leading-loose space-y-1 max-w-[592px] w-full xl:text-[20px] text-[16px] text-center lg:text-left'>ที่ผ่านมาเราส่งเสริมให้นิสิตมีกระบวนการคิดวิเคราะห์และการบูรณาการ ศาสตร์วิทยาการคอมพิวเตอร์ ผ่านการทำกิจกรรมนอกบทเรียนต่างๆ การเข้าร่วมประกวด งานประชุมวิชาการ ตลอดจนกิจกรรมทั้งในประเทศ และต่างประเทศ</p>
      </div>
      <div className='mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6'>
        {Items.map(item => (
          <button key={item.date} className='relative h-[500px] rounded-3xl overflow-hidden transition-all hover:scale-95' onClick={() => router.push(item.route)}>
            <div className='w-full h-full relative'>
              <Image className='w-full h-full object-cover' src={item.image} alt="Activity Image" fill />
            </div>
            <div className='absolute left-0 bottom-0 flex justify-between items-end gap-2 w-full p-4 bg-black/[.5] backdrop-blur-lg border-t border-[#111111]/[.15]'>
              <div className='flex flex-col justify-between'>
                <p className='w-full h-[56px] text-white text-md lg:text-xl text-left font-bold overflow-hidden'>{item.title}</p>
                <p className='mt-1 text-white text-sm text-left'>{item.date}</p>
              </div>
              <div>
                <div className='grid place-items-center size-[40px] text-white border border-white rounded-full'>
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
