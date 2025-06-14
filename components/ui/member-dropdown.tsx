'use client';
import React from 'react'

export default function MemberDropdown() {
  return (
    <div>
      
    </div>
  )
}

// import {
//   Dropdown,
//   DropdownTrigger,
//   DropdownMenu,
//   DropdownItem,
// } from '@nextui-org/dropdown';
// import { Button } from '@nextui-org/button';
// import { useMemo, useState } from 'react';

// export default function App() {
//   const [selectedKeys, setSelectedKeys] = useState(new Set(['All']));

//   const selectedValue = useMemo(
//     () => Array.from(selectedKeys).join(', ').replaceAll('_', ' '),
//     [selectedKeys]
//   );

//   return (
//     <Dropdown>
//       <DropdownTrigger>
//         <Button
//           color='primary'
//           variant='flat'
//           className='capitalize rounded-lg border-2 border-sky-300'
//         >
//           {selectedValue}
//         </Button>
//       </DropdownTrigger>
//       <DropdownMenu
//         aria-label='Single selection example'
//         variant='flat'
//         disallowEmptySelection
//         selectionMode='single'
//         selectedKeys={selectedKeys}
//         onSelectionChange={setSelectedKeys}
//         className='capitalize rounded-md bg-white drop-shadow-md'
//       >
//         <DropdownItem key='All'>All</DropdownItem>
//         <DropdownItem key='KU83'>KU83</DropdownItem>
//         <DropdownItem key='KU82'>KU82</DropdownItem>
//         <DropdownItem key='KU81'>KU81</DropdownItem>
//         <DropdownItem key='KU80'>KU80</DropdownItem>
//       </DropdownMenu>
//     </Dropdown>
//   );
// }
