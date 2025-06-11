'use client';
import Image from 'next/image';

export default function Professor({image, name, email, id}: {image: string, name: string, email: string, id: string}) {
    return(
        <div className='flex flex-col items-start gap-2 w-[250px] h-[400px] flex-shrink-0 mt-5'>
        <div className='w-full h-[400px] overflow-hidden rounded-[8px]' onClick={() => loadProfessorDetails(id)}>
        <Image
          src={image}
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
        <p className='text-lg font-semibold h-fit'>{name}</p>
        <p className='text-sm text-balance'>{email}</p>
    </div>
    )
}

function loadProfessorDetails(id: string) {
  return (
    console.log(`Professor ${id} details loaded.`)
  )
}