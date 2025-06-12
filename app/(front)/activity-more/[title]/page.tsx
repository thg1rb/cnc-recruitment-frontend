'use client'
import ImageSlider from "@/components/activity/ImageSlider";
import { BackIcon } from "@/components/icon";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function AcitivityMorePage() {
  const params = useParams()
  const title = decodeURIComponent(Array.isArray(params.title) ? params.title[0] : params.title)
  return <>
    <div className=" ">
      <p className="text-[64px] font-bold">ผลงาน/กิจกรรมพวกเรา <span className="text-[#00A3F7]">CNC</span></p>
      <div className="flex gap-[24px] items-center mb-[32px]">
        <BackIcon />
        <p className="text-[28px] font-[600]">{title}</p>
      </div>
      <ImageSlider />
    </div>
  </>
} 