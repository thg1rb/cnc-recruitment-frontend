'use client'
import ActivityListMore from "@/components/activity/activity-list-more";
import ImageSlider from "@/components/activity/ImageSlider";
import { BackIcon } from "@/components/icon";
import Footer from "@/components/layout/footer";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";

export default function AcitivityMorePage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const title = decodeURIComponent(Array.isArray(params.title) ? params.title[0] : params.title);
  const activities = JSON.parse(searchParams.get('activities') || '[]');

  return <>
    <div className="h-full w-full relative overflow-hidden pt-[5.8rem]">
      <div className="max-w-[1092px] mx-auto overflow-x-hidden px-[30px]">
        <div className="z-10 relative">
          <p className="text-[64px] font-bold ">ผลงาน/กิจกรรมพวกเรา <span className="text-[#00A3F7]">CNC</span></p>
          <div className="flex gap-[24px] items-center mb-[32px] z-10">
            <BackIcon />
            <p className="text-[28px] font-[600]">{title}</p>
          </div>
          <ImageSlider sliderDataArray={activities} />
          <ActivityListMore activities={activities} />
        </div>
        <Footer />
      </div>
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={500} height={269} className="z-0 absolute -left-[150px] top-[307px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={288} height={155} className="z-0 absolute left-[173px] top-[62px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={560} height={253} className="z-0 absolute -right-[173px] top-[45px] animate-floatX" />
      <Image src={"/image/activity-more/cloud.png"} alt="Cloud" width={383} height={173} className="z-0 absolute left-[1010px] top-[518px] animate-floatX" />
    </div>
  </>
} 