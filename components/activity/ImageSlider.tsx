'use client'
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "../icon";
import { useState } from "react";
import { Activity } from "@/type/ActivityMore";

export default function ImageSlider({ sliderDataArray, setUpActivity, togglePopup }: { sliderDataArray: Activity[], setUpActivity: (value: Activity) => void, togglePopup: () => void }) {

  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1))
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1))

  return <div className="relative rounded-[16px] overflow-hidden z-20 mb-[64px]">
    <div className="flex transition-transform ease-in-out duration-500"
      style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
    >
      {sliderDataArray.map((element: Activity, index: number) => (
        <div className="w-full h-[500px] flex-shrink-0 relative " key={index}>
          <Image src={element.image} className="object-cover " fill alt={element.title} />
        </div>
      ))}
    </div>
    <div className="flex flex-col lg:flex-row gap-y-2 justify-between absolute left-0 right-0 bottom-0 text-white backdrop-blur-lg bg-black/50 py-[16px] px-[32px] z-50" >
      <div className="flex-col">
        <p className="text-[16px] lg:text-[20px] text-center lg:text-left font-[600]">{sliderDataArray[currentImageIndex].title}</p>
        <p className="text-[12px] lg:text-[16px] text-center lg:text-left font-[400]">{sliderDataArray[currentImageIndex].date}</p>
      </div>
      <button className="text-[12px] lg:text-[16px] border-white border-2 py-[11px] px-[22px] rounded-full hover:bg-white hover:text-black transition-all" onClick={() => {
        setUpActivity(sliderDataArray[currentImageIndex])
        togglePopup()
      }}>
        ดูรายละเอียด
      </button>
    </div>
    <button className=" transition-all absolute top-1/2 right-[20px] -translate-y-1/2 backdrop-blur-sm p-2 rounded-full bg-black/30 cursor-pointer hover:scale-90 disabled:opacity-0 disabled:pointer-events-none" onClick={nextImage} disabled={currentImageIndex === sliderDataArray.length - 1}>
      <ArrowRight />
    </button>
    <button className="transition-all absolute top-1/2 left-[20px] -translate-y-1/2 backdrop-blur-sm p-2 rounded-full bg-black/30 cursor-pointer hover:scale-90 disabled:opacity-0 disabled:pointer-events-none" onClick={prevImage} disabled={currentImageIndex === 0}>
      <ArrowLeft />
    </button>
  </div>
}