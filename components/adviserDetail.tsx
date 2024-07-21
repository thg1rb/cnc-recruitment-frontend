import Image from 'next/image';
import React from "react";
import {Link} from "@nextui-org/react";


interface AdviserProp{
    name:string,
    email:string
    BS:string
    MS:string
    Phd:string
    image:string

}

export  default function Adviser({name,email,BS,MS,Phd,image}:AdviserProp){
    return(
        <div>
            <div className=''>
                <Link href="/members" underline="always">Back</Link>
                <h1 className='text-center '>{name}</h1>
            </div>
            <h2 className='text-center pt-5'>อาจารย์ที่ปรึกษา</h2>
            <div className='flex justify-center pt-14'>
            <div className="grid grid-cols-2 gap-28 justify-items-center">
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
                        <p className='text-sky-600 text-s' > ประวัติการศึกษา </p>
                        <h2 className='font-bold'>Education</h2>
                        <div className='pt-5'>
                            <p>- {BS}</p>
                            <p>- {MS}</p>
                            <p>- {Phd}</p>
                        </div>
                        <p className='text-sky-600 text-s pt-10' >งานวิจัย</p>
                        <h2 className='font-bold'>Research</h2>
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
        
       
       
    )
}