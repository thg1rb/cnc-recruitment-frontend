'use client';
import { useState } from 'react';
import { professorsData } from '@/app/(front)/professors/data';
import { on } from 'events';
import Image from 'next/image';
import { MinimizeIcon } from './icon';

export default function ProfessorPopup({
  professorID,
  isVisible,
  setShowPopup,
}: {
  professorID: string;
  isVisible?: boolean;
  setShowPopup: Function;
}) {
  const professor = professorsData.find(
    (professor) => professor.id === professorID
  );
  const [isCardHovered, setIsCardHovered] = useState(false);
  if (!isVisible) return null;
  return (
    professor && (
      <div
        className='fixed inset-0 bg-black bg-opacity-25 backdrop-blur-sm flex justify-center items-center z-50 transition-all'
        onClick={() => setShowPopup(false)}
      >
        <div
          className='w-[300px] sm:w-[800px]'
          onClick={(e) => e.stopPropagation()}
        >
          <div className='bg-white p-6 rounded-2xl'>
            <div className='flex flex-row justify-between items-center w-full'>
              <p className='font-semibold'>อาจารย์ประจำห้องปฏิบัติการ</p>
              <button
                className='text-sm text-balance'
                onClick={() => {
                  setShowPopup(false);
                  setIsCardHovered(false);
                }}
                onMouseEnter={() => setIsCardHovered(true)}
                onMouseLeave={() => setIsCardHovered(false)}
              >
                <MinimizeIcon isHovered={isCardHovered} />
              </button>
            </div>
            {/* <p className='font-semibold'>อาจารย์ประจำห้องปฏิบัติการ</p> */}
            <div className='flex flex-col sm:flex-row gap-4'>
              <div className='flex flex-col items-start gap-2 w-[300px] h-[300px] sm:h-[350px] flex-shrink-0 mt-5'>
                <Image
                  width={300}
                  height={250}
                  src={professor.image}
                  className='w-[200px] sm:w-[250px] h-[250px] sm:h-[400px] overflow-auto object-cover rounded-[16px]'
                  priority
                  alt='logo'
                />
                <p className='text-lg font-semibold h-fit'>{professor.name}</p>
                <p className='text-sm text-balance'>{professor.email}</p>
              </div>
              <div className='flex flex-col gap-2 w-full h-[250px] sm:h-[450px] pt-6 overflow-y-scroll'>
                <p className='text-md font-semibold'>
                  ความเชี่ยวชาญ และงานวิจัยที่สนใจ
                </p>
                <p className='text-sm text-balance'>{professor.expertise}</p>
                <p className='text-md font-semibold mt-2'>ประวัติการศึกษา</p>
                <p className='text-sm text-balance whitespace-pre-line'>
                  {professor.education}
                </p>
                <p className='text-md font-semibold mt-2 mb-3'>ผลงานวิจัย</p>
                {professor.id !== 'suttipong' &&
                  professor.id !== 'sornchai' &&
                  Object.entries(professor.works!)
                    .sort((a, b) => Number(b[0]) - Number(a[0]))
                    .map(([year, titles]) => (
                      <div
                        key={year}
                        className='flex gap-4'
                      >
                        <p className='font-bold w-12 flex-shrink-0 mb-2'>
                          {year}
                        </p>
                        <div className='flex flex-col gap-1'>
                          {titles.map((title: string, i: number) => (
                            <p
                              key={i}
                              className='mb-3'
                            >
                              {title}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
}
