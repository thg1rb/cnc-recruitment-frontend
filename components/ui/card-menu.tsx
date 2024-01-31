import Image from "next/image";
import {
  BookmarkIcon,
  StarIcon,
  Share2Icon,
  DotsHorizontalIcon,
} from "@radix-ui/react-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

const AnnounceCard = () => {
  return (
    <div className="flex flex-col w-[340px] h-[360px] bg-white rounded-[10px] hover:shadow-[16px_8px_30px_-3px_rgba(0,0,0,0.11)]">
      <div className=" basis-[215px]">
        <Image
          src={""}
          alt="Announce Card Picture"
          className=" bg-slate-200 h-[215px] rounded-t-[10px]"
        />
      </div>
      <div className="basis-[145px] px-[16px] py-[25px]">
        <div className=" flex flex-col justify-center">
          <div className="mb-[10px] text-gray-400 text-[15px]">
            32 Aug. 2023
          </div>
          <div className="text-gray-800 h-[50px]  text-[18px] text-ellipsis overflow-hidden">
            I recently read an article by Bruce Kasanoff today.
          </div>
        </div>
      </div>
    </div>
  );
};

const ThreadCard = () => {
    return(
        <div className="flex flex-row w-[700px] h-[225px] bg-white rounded-[10px] hover:shadow-[16px_8px_30px_-3px_rgba(0,0,0,0.11)]">
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,200,0,0" />
            <div className='basis-[475px] px-[25px] py-[16px]'>
                <div className=' flex flex-col justify-between'>
                    <div className=' flex flex-row justify-between mb-[10px]'>    
                        <span className=' text-gray-800 text-[15px]'>John Doe</span>                                                
                        <span className=' text-gray-400 text-[11px]'>18h ago</span>
                    </div>
                    <div className=' font-bold text-[18px] pr-[50px] pb-[10px] h-[70px]'>Morbi habitasse felis nulla arcu, morbi ultricies Morbi habitasse felis nulla. </div>
                    <div className=' text-ellipsis  text-[15px] overflow-hidden pr-[60px] pb-[20px] h-[50px]'>Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id Volutpat tellus porta felis, accumsan. Praesent quis amet et scelerisque dictum fringilla id</div>
                    <div className='grid grid-cols-2 pt-[15px]'>
                        <div className='inline-flex items-center  gap-[10px]'>
                            <span className="material-symbols-outlined">sell</span>
                            <span className='text-[11px]'>Soceity</span>
                        </div>
                        <div className=' justify-self-end'>
                            <BookmarkIcon/>
                        </div>
                    </div>
                </div>
            </div>
            <div className=" justify-self-end">
              <BookmarkIcon />
            </div>
          </div>
        </div>
      </div>
      <div className="basis-[225px]">
        <Image
          src={""}
          alt="Thread Card Picture"
          className=" bg-slate-200 w-[225px] h-[225px] rounded-r-[10px]"
        />
      </div>
    </div>
  );
};

const CommentBox = ({ content }: any) => {
  return (
    <div className="flex flex-col w-full max-h-[200px] border shadow-sm rounded-[10px] px-[20px] py-[16px] hover:shadow-[0px_6.5px_22px_-3px-rgba(0, 0, 0, 0.05)]">
      <div className="basis h-[40px]">
        <div className="grid grid-cols-2 pb-[12px]">
          <div className=" inline-flex items-center  gap-[10px]">
            <Avatar className="w-[35px] h-[35px]">
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <small>amyrobson</small>
            <small className="muted">1 month ago</small>
          </div>
          <span className=" justify-self-end">
            <DotsHorizontalIcon />
          </span>
        </div>
      </div>
      <div className="basis my-2 overflow-scroll text-ellipsis">
        <small className="font-normal">{content}</small>
      </div>
      <div className="basis mt-1">
        <div className="grid grid-cols-2">
          <div className="inline-flex items-center  gap-[8px]">
            <StarIcon />
            <span className="text-[13px]">18</span>
            <Share2Icon />
            <span className="text-[13px]">2</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="hover:rounded-2xl text-primary font-medium hover:text-primary justify-self-end"
          >
            Reply
          </Button>
        </div>
      </div>
    </div>
  );
};

const CommentReplyBox = ({ content }: any) => {
  return (
    <div className="grid border-l border-sky-300 dark:border-gray-600 pl-7 ml-7 gap-4">
      <CommentBox content="Reply ! wow wow wow/" />
      <CommentBox content="Reply again ! wow wow wow/" />
    </div>
  );
};

export { AnnounceCard, ThreadCard, CommentBox, CommentReplyBox };
