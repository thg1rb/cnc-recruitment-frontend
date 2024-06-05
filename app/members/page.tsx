import MemberComponent from '@/components/member-component';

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
            <div className='font-bold text-3xl my-20'>Members</div>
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