import Image from "next/image"
import Link from "next/link";

interface AwardProps {
    name: string;
    description: string;
    image: string;
    date: string;
    id?: number;
    goto?: string;
}


export default function AwardCard({name, description, image, date, id, goto}: AwardProps) {
    return (
        <Link
            href={goto ? goto : `/awards/${id}`}
            className="flex flex-col justify-center items-center"
        >
            <div className="md:flex w-[80%] lg:w-[50%] shadow-lg p-2 hover:scale-105 transition-transform duration-300 ease-in-out">
                <Image src={image}
                    width={5000} height={5000}
                    className="object-cover md:w-1/3 md-10 md:mr-10 rounded-lg"
                    alt="image moke up for show the reward item"
                />
                <div className="p-3">
                    <p className="text-lg md:text-xl font-bold">{name}</p>
                    <p className="my-3 text-xs md:text-sm text-[#666666]">{description}</p>
                    <p className="text-xs md:text-sm text-right text-gray-400">{date}</p>
                </div>
            </div>
        </Link>
    )
}