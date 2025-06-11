'use client';
import Professor from '@/components/professor-card';
import { professorsData } from '@/app/(front)/professors/data';

export default function ProfessorsSection() {
  return (
    <div>
      <h1 className='py-4'>
        <span>อาจารย์และ</span> <br />
        <span>บุคลากรใน </span>
        <span className='text-[#00A3F7]'>CNC</span>
      </h1>
      <div className='flex overflow-x-auto gap-4 px-4 py-2 w-full'>
        <div className='flex flex-nowrap gap-4'>
          {professorsData.map((professor) => (
            <Professor
              key={professor.id}
              image={professor.image}
              name={professor.name}
              email={professor.email}
              id={professor.id}
            />
          ))}

        </div>
      </div>
    </div>
  );
}
