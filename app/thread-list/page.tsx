import { ThreadCard } from "@/components/ui/card-menu";
import ThreadList from "./thread-list";
import CheckedBox from "./checked-box";


export default function Home() {
    return(
        <div className="flex flex-row gap-60">
            <div className=" basis-5/12">
                <div>Tags</div>
                <CheckedBox title='Society' amount={15}/>
                <CheckedBox title='AI' amount={15}/>
            </div>
            <div className=" basis-7/12 ">
                <div className="pb-7">
                    <ThreadList/>
                </div>
                
                
                
                
                
            </div>
            
        </div>
    );
}