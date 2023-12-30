import Image from "next/image"

interface RewardProps {
    name: string;
    description: string;
    image: string;
    date: string;
    id?: number;
}


export default function Reward({name, description, image, date, id}: RewardProps) {
    return (
        <div className="md:flex w-[80%] lg:w-[50%]">
            <Image src={image}
                width={5000} height={5000}
                className="object-cover md:w-1/3 md-10 md:mr-10 rounded-lg"
                alt="image moke up for show the reward item"
            />
            <div className="py-3">
                <p className="text-lg md:text-xl font-bold">{name}</p>
                <p className="my-3 text-xs md:text-sm text-[#666666]">{description}</p>
                <p className="text-xs md:text-sm text-right text-gray-400">{date}</p>
            </div>
        </div>
    )
}