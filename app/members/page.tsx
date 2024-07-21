

import React from "react";

import MemberComponent from '@/components/member-component';
import DropdownSelecMembers from '@/components/ui/member-dropdown';
import {Button} from "@nextui-org/react";

export default function Members() {

    const name="Name";
    const position="Position";

    return (
        <div className='flex-col text-center'>
            <div className='font-bold text-3xl my-20'>Advisers</div>
            <div className="w-full flex justify-center">
                <div className="flex flex-wrap gap-10 xl:gap-28 sm:w-7/12 justify-center">
                    {
                        Array.from({ length: 4 }).map((_, index) => (
                            <MemberComponent key={index} name={name} position={position} memid={String(index)} />
                        ))
                    }
                </div>
            </div>
            <div className='flex my-20'>
                <div className='flex justify-center w-full'>
                    <div className="font-bold text-3xl flex place-content-end ">
                        Members
                    </div>
                </div>
                <div className="absolute right-[33px] md:right-[100px]">
                    <div className="flex place-content-end"> <DropdownSelecMembers/></div>
                </div>
            </div>
            <div className="w-full flex justify-center">
                <div className="flex flex-wrap gap-10 xl:gap-28 sm:w-7/12 justify-center">
                    {
                        Array.from({ length: 12 }).map((_, index) => (
                            <MemberComponent key={index} name={name} position={position} memid={String(index)} />
                        ))
                    }
                </div>
            </div>
        </div>
    )
}
