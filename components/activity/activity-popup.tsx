import { Activity } from "@/type/ActivityMore";
import { MinimizeIcon } from "../icon";
import Image from "next/image";
import { useState } from "react";
import { sessionActivities } from "@/data/activities";

export default function AcitvityPopup({ activity, togglePopup, isPopupOpen }: { activity: Activity | null, togglePopup: () => void, isPopupOpen: boolean }) {
  const [isHoveredIcon, setIsHoveredIcon] = useState<boolean>(false);
  const isSessionActivity = activity && sessionActivities.some((session) => session.title === activity.title);

  return <>
    {activity === null ? <div></div> :
      <div className={`transition-all fixed left-0 right-0 top-0 bottom-0 backdrop-blur-sm bg-black/25 z-50 flex justify-center items-center ${isPopupOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} onClick={() => {
        togglePopup()
      }}>
        <div className={`flex flex-col gap-5 transition-all p-8 mx-10 rounded-[16px] w-full max-w-[1032px] h-[688px] bg-white ${isPopupOpen ? "scale-100" : "scale-90"}`} onClick={(e) => e.stopPropagation()}>
          <div className="flex justify-between items-center">
            <div className="flex flex-col flex-1">
              <p className="font-[600] text-[18px] lg:text-[28px]">{activity.title}</p>
              <p className="font-[500] text-[16px] lg:text-[20px]">{activity.date}</p>
            </div>
            <button className="hover:scale-90 transition-all" onMouseEnter={() => setIsHoveredIcon(true)} onMouseLeave={() => setIsHoveredIcon(false)} onClick={() => {
              togglePopup()
            }}>
              <MinimizeIcon isHovered={isHoveredIcon} />
            </button>
          </div>
          <div className="max-w-[984px] relative h-[474px] rounded-[16px] overflow-hidden">
            <Image src={activity.image} alt={activity.title} fill className={`${isSessionActivity ? "object-contain" : "object-contain lg:object-cover"}`} />
          </div>
          <div className="flex gap-5">
            <div className="flex flex-col flex-1">
              <p className="font-[600] text-[16px] lg:text-[20px]">รายละเอียด</p>
              <p className="font-[400] text-[12px] lg:text-[16px]">{activity.desc}</p>
            </div>
          </div>
        </div>
      </div >
    }
  </>
}