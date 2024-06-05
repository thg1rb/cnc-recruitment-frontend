'use client';

import Image from "next/image";
import { useRouter } from 'next/navigation';

interface MemberComponentProps {
    image?: string;
    name: string;
    position: string;
    memid?: string;
}

export default function MemberComponent({ image, name, position, memid }: MemberComponentProps) {

    const router = useRouter();

    return (
        <div 
            onClick={() => {router.push(`/members/${memid}`);}}
            className="flex flex-col items-center object-cover xl:w-1/12 lg:w-2/12 md:w-1/4 gap-2 hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer">
            <Image
                src={image ? image : "/assets/images/rewardImage.png"}
                width={5000} height={5000}
                className="rounded-lg"
                alt="member / advisor image"
            />
            <div className="font-bold">{name}</div>
            <div className="">{position}</div>
        </div>
    )
}