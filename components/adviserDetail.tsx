import Image from 'next/image';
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
            <h1 className='text-center '>{name}</h1>
            <div className='flex justify-center pt-20'>
            <div className="grid grid-cols-2 gap-16">
                <div>
                    <Image
                        src={image}
                        width={330}
                        height={330}
                        priority
                        alt={name}
                        className=' rounded-[50px]'
                    />
                    <p className='text-center text-s pt-5'>{email}</p>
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
                    </div>
                    
                </div>
            </div>
                
                
            </div>
        </div>
        
       
       
    )
}