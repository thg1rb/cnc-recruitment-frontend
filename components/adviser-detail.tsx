'use client';

import Image from 'next/image';
import React from 'react';
import { Link } from '@nextui-org/react';

interface AdviserProp {
  name: string;
  email: string;
  status: string;
  BS: string;
  MS: string;
  Phd: string;
  image: string;
  topic_1: string;
  topic_2: string;
}

export default function Adviser({
  name,
  email,
  status,
  BS,
  MS,
  Phd,
  image,
  topic_1,
  topic_2,
  
}: AdviserProp) {
  return (
    <div>
      <div className=''>
        <Link
          href='/members'
          underline='always'
        >
          Back
        </Link>
        <h1 className='text-center'>{name}</h1>
      </div>
      <h2 className='text-center pt-5'>{status}</h2>
      <div className='flex justify-center pt-14'>
        <div className='grid grid-cols-2 gap-28 justify-items-center'>
          <div className='place-content-center'>
            <div>
              <Image
                src={image}
                width={330}
                height={330}
                priority
                alt={name}
                className=' rounded-[50px]'
              />
            </div>
            <div className='text-center'>
              <p className='text-s pt-10'>{name}</p>
              <p className='text-s pt-1'>{email}</p>
            </div>
          </div>
          <div>
            <div>
              <h2 className='font-bold'>{topic_1}</h2>
              <div className='pt-5'>
                <p>- {BS}</p>
                <p>- {MS}</p>
                <p>- {Phd}</p>
              </div>
              <h2 className='font-bold pt-14'>{topic_2}</h2>
              <div className='pt-5'>
                <p>- {BS}</p>
                <p>- {MS}</p>
                <p>- {Phd}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
