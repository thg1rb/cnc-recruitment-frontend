import Image from 'next/image';
interface ActivityProp{
    quote:string,
    activities:string
    detail:string
    image:string
}
export  default function Activity({quote,activities,detail,image}:ActivityProp){
    return(
        <div className='flex flex-col text-center  items-center  gap-3 '>
        <p className='text-sky-600 text-xl' >
        {quote}
        </p>
        <h1 className='text-5xl font-semibold h-fit'>{activities}</h1>
        <p className='w-[564px] text-base p-0 mb-2 text-balance'>{detail}</p>
        <Image
          src={image}
          width={892}
          height={472}
          priority
          alt='logo'
          className=' rounded-[8px]'
        />
    </div>
    )
}