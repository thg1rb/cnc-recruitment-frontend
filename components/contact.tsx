'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

import { FaFacebookSquare, FaInstagram, FaYoutube, FaMapMarkedAlt } from 'react-icons/fa';
import { LuMapPin } from 'react-icons/lu';
import { GoMail } from 'react-icons/go';
import MapFrame from '@/components/map-frame';
import { FacebookIcon, InstagramIcon, LocationIcon, MailIcon, MapIcon, YoutubeIcon } from './icons/icon';
export default function Contact() {
  return (
    <main>
      <div className='max-w-2xl mt-8 lg:max-w-5xl mx-auto'>
        <div className='text-center'>
          <h1 className='text-4xl xl:text-[64px] sm:text-[50px] text-[32px] font-bold leading-normal'>ติดต่อเรา <span className='text-[#00A3F7]'>CNC</span></h1>
          <div className='text-center gap-x-7 py-6 mt-5 lg:mt-8'>
            <Link href='https://www.facebook.com/CNCXisAwesome?mibextid=2JQ9oc'>
              <Button variant='link'>
                <FacebookIcon />
                <span className='link'>CNC X</span>
              </Button>
            </Link>
            <Link href='https://www.instagram.com/cnc.csku?igsh=YTdiczFmeHAwcmd5'>
              <Button variant='link'>
                <InstagramIcon />
                <span className='link'>cnc.csku</span>
              </Button>
            </Link>
            <Link href='https://youtube.com/@cnclabku2989?si=tt8BtTOaBDhg9JWa'>
              <Button variant='link'>
                <YoutubeIcon />
                <span className='link'>CNC Lab @KU</span>
              </Button>
            </Link>
            <Link href='mailto:cnc.csku@gmail.com'>
              <Button variant='link'>
                <MailIcon />
                <span className='link'>cnc.csku@gmail.com</span>
              </Button>
            </Link>
          </div>
        </div>

        <div className='mt-5 lg:mt-10 grid items-center lg:grid-cols-2 gap-6 lg:gap-16'>
          <MapFrame />

          <div className='flex-col h-full items-start divide-y divide-[#006DA5]'>
            <div className='flex gap-x-7 py-6'>
              <LocationIcon />
              <div className='grow'>
                <h5 className='font-semibold text-gray-800 dark:text-gray-200'>SC45 8th floor, room 833</h5>
                <span className='text-sm'>Kasetsart University,</span>
                <br />
                <span className='text-sm'>Faculty of Science , Department of Computer Science</span>
              </div>
            </div>
            <div className='flex gap-x-7 py-6'>
              <MapIcon />
              <div className='grow'>
                <h5 className='font-semibold text-gray-800 dark:text-gray-200'>50 Thanon Ngamwongwan,</h5>
                <span className='text-sm'>Khwaeng Lat Yao, Khet Chatuchak, Bangkok 10900</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
