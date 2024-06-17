

import React from "react";

import MemberComponent from '@/components/MemberComponent';
import DropdownSelecMembers from '@/components/ui/member-dropdown';
import {Button} from "@nextui-org/react";

export default function Members() {

    const name="Name";
    const position="Position";

    return (
        <div className='flex-col text-center'>
            <div className='font-bold text-3xl my-20'>Advisers</div>
            <div className="flex flex-wrap gap-28 justify-center">
                {
                    Array.from({ length: 4 }).map((_, index) => (
                        <MemberComponent key={index} name={name} position={position} memid={String(index)} />
                    ))
                }
            </div>
            <div className='flex my-20'>
                <div className='flex-auto'>
                    <div className="font-bold text-3xl flex place-content-end ">
                        Members
                    </div>
                </div>
                <div className="flex-auto">
                    <div className="flex place-content-end"> <DropdownSelecMembers/></div>
                </div>
                <div className="flex-none w-16">

                </div>
            </div>
            <div className="flex flex-wrap gap-28 justify-center">
                {
                    Array.from({ length: 12 }).map((_, index) => (
                        <MemberComponent key={index} name={name} position={position} memid={String(index)} />
                    ))
                }
            </div>
        </div>
    )
}