'use client'
import ImageSlider, { SliderDataArray } from "@/components/activity/ImageSlider";
import { BackIcon } from "@/components/icon";
import Image from "next/image";
import { useParams } from "next/navigation";

export default function AcitivityMorePage() {
  const sliderDataArray: SliderDataArray[] = [
    { image: "ACM_1.jpg", title: "ACM SIGCOMM 2023 Conference (SEA)", date: "13 กันยายน 2566" },
    { image: "BKKNIX_1.jpg", title: "BKKNIX Peering Forum 2025", date: "22 พฤษภาคม 2568" },
    { image: "WICM_1.jpg", title: "Workshop Internet Cencorship Measurement", date: "21 พฤษภาคม 2568" },
    { image: "IPV6_1.jpg", title: "IPv6 Certification Workshop Thailand", date: "30 พฤษภาคม 2568" },

  ]
  const params = useParams()
  const title = decodeURIComponent(Array.isArray(params.title) ? params.title[0] : params.title)
  return <>
    <div className="max-w-[1032px] mx-auto">
      <div className="z-50 relative">
        <p className="text-[64px] font-bold ">ผลงาน/กิจกรรมพวกเรา <span className="text-[#00A3F7]">CNC</span></p>
        <div className="flex gap-[24px] items-center mb-[32px] z-10">
          <BackIcon />
          <p className="text-[28px] font-[600]">{title}</p>
        </div>
        <ImageSlider sliderDataArray={sliderDataArray} />
      </div>
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute left-[1010px] top-[518px] animate-floatX" />
    </div>
  </>
} 