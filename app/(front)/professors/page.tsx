'use client';
import Professor from '@/components/professor-card';
import { professorsData } from '@/app/(front)/professors/data';
import { useState } from 'react';
import ProfessorPopup from '@/components/professor-popup';

export default function ProfessorPage() {
  const [showPopup, setShowPopup] = useState(false);
  const [professorID, setProfessorID] = useState('');
  return (
    <main className='flex flex-col justify-start items-center gap-20 mt-20 pt-10'>
      <div className='flex flex-col justify-start justify-items-center sm:justify-items-start items-center sm:items-start text-center gap-5 '>
        <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold'>
          <span className='text-black'>อาจารย์ และบุคลากรใน </span>
          <span className='text-[#00A3F7]'>CNC </span>
        </h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4 pb-10 items-center'>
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
    </main>
  );
}
