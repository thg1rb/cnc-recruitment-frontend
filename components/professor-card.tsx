'use client';
import Image from 'next/image';
import { professorsData } from '@/app/(front)/professors/data';

export default function Professor({id, setShowPopup, showPopup, setProfessorID}: {id: string , setShowPopup: Function, showPopup: boolean, setProfessorID: Function}) {
    const professor = professorsData.find((professor) => professor.id === id);  
  return(professor &&
        <div className='flex flex-col items-start gap-2 w-[250px] h-[400px] flex-shrink-0 mt-5'>
        <div className='w-full h-[400px] overflow-hidden rounded-[16px]' onClick={() => {setProfessorID(id); setShowPopup(!showPopup)}}>
        <Image
          src={professor.image}
          width={250}
          height={400}
          priority
          alt='logo'
          className='transition duration-300 ease-in-out hover:scale-105 cursor-pointer'
          style={{
              objectFit: "cover",
              borderRadius: "16px", 
            }}
            />
        </div>
        <p className='text-lg font-semibold h-fit'>{professor.name}</p>
        <p className='text-sm text-balance'>{professor.email}</p>
    </div>
    )
}
