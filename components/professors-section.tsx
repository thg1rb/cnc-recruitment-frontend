'use client';
import Professor from '@/components/professor-card';
import { professorsData } from '@/app/(front)/professors/data';
import { useState } from 'react';
import ProfessorPopup from './professor-popup';

export default function ProfessorsSection() {
  const [showPopup, setShowPopup] = useState(false);
  const [professorID, setProfessorID] = useState('');
  return (
    <div className='items-center'>
      <h1 className='py-4 xl:text-[64px] sm:text-[50px] text-[32px] font-bold leading-normal sm:text-left text-center'>
        <span>อาจารย์และ</span> <br />
        <span>บุคลากรใน </span>
        <span className='text-[#00A3F7]'>CNC</span>
      </h1>
      <div className='overflow-x-auto gap-4 px-4 py-2 w-full items-center justify-center'>
        <div className='flex flex-nowrap gap-4'>
          {professorsData.map((professor) => (
            <Professor
              key={professor.id}
              id={professor.id}
              setShowPopup={setShowPopup}
              showPopup={showPopup}
              setProfessorID={setProfessorID}
            />
          ))}
        </div>
      </div>
      <ProfessorPopup
        professorID={professorID}
        isVisible={showPopup}
        setShowPopup={setShowPopup}
      />
    </div>
  );
}
