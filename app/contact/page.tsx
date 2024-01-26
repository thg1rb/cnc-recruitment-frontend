"use client";
import { Button } from "@/components/ui/button";

import {
  FaFacebookSquare,
  FaInstagram,
  FaYoutube,
  FaMapMarkedAlt,
} from "react-icons/fa";
import { LuMapPin } from "react-icons/lu";
import { GoMail } from "react-icons/go";
import MapImage from "@/components/map-image";
export default function Page() {
  return (
    <main>
      {/* <div className="max-w-[85rem] px-4 py-10 sm:px-6 lg:px-8 lg:py-14 mx-auto"> */}
      <div className="max-w-2xl mt-8 lg:max-w-5xl mx-auto">
        <div className="text-center">
          <h1>Contact us</h1>
          {/* <span>We'd love to talk about how we can help you.</span> */}
          <div className="text-center gap-x-7 py-6 mt-5 lg:mt-8">
            <a href="https://www.facebook.com/CNCXisAwesome?mibextid=2JQ9oc">
              <Button variant="link">
                <FaFacebookSquare className="icon" />
                <a className="link">CNC X</a>
              </Button>
            </a>
            <a href="https://www.instagram.com/cnc.csku?igsh=YTdiczFmeHAwcmd5">
              <Button variant="link">
                <FaInstagram className="icon" />
                <a className="link">cnc.csku</a>
              </Button>
            </a>
            <a href="https://youtube.com/@cnclabku2989?si=tt8BtTOaBDhg9JWa">
              <Button variant="link">
                <FaYoutube className="icon" />
                <a className="link">CNC Lab @KU</a>
              </Button>
            </a>
            <a href="mailto:cnc.csku@gmail.com">
              <Button variant="link">
                <GoMail className="icon" />
                <a className="link">cnc.csku@gmail.com</a>
              </Button>
            </a>
          </div>
        </div>

        <div className="mt-5 lg:mt-10 grid items-center lg:grid-cols-2 gap-6 lg:gap-16">
          <MapImage />

          <div className="flex-col h-full items-start divide-y divide-gray-200 dark:divide-gray-800">
            <div className="flex gap-x-7 py-6">
              <LuMapPin className="h-6 w-6 stroke-gray-600 dark:stroke-gray-200" />
              <div className="grow">
                <h5 className="font-semibold text-gray-800 dark:text-gray-200">
                  SC45 8th floor, room 833
                </h5>
                <span className="text-sm">Kasetsart University,</span>
                <br />
                <span className="text-sm">
                  Faculty of Science , Department of Computer Science
                </span>
              </div>
            </div>
            <div className="flex gap-x-7 py-6">
              <FaMapMarkedAlt className="icon" />
              <div className="grow">
                <h5 className="font-semibold text-gray-800 dark:text-gray-200">
                  50 Thanon Ngamwongwan,
                </h5>
                <span className="text-sm">
                  Khwaeng Lat Yao, Khet Chatuchak, Bangkok 10900
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* </div> */}
    </main>
  );
}
