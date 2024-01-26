"use client";

import Link from "next/link";
import Image from "next/image";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import React from "react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

export default function Footer() {
  return (
    <div className="flex items-end">
      <div className="flex justify-center w-full mt-16 py-[16px] sm:px-[48px] md:px-[70px] px-[25px]">
        <a href="/">
          <Image
            src="/image/cncLogo.svg"
            width={64}
            height={47}
            priority
            alt="logo"
          />
        </a>
        <Button variant="link">Privacy Policy</Button>
      </div>
    </div>
  );
}
