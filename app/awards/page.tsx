"use client";
import Image from 'next/image';
import pic from '@/public/assets/images/rewardImage.png';
import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView, lightDefaultTheme } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
 

// interface AwardProps {
//     name: string;
//     description: string;
//     image: string;
//     date: string;
//     id?: number;

// }
export default function Award() {
    const editor = useCreateBlockNote({
        initialContent: [
        {
          "id": "c7dd3af7-b64f-4f9d-8370-6ac2e9291716",
          "type": "paragraph",
          "props": {
            "textAlignment": "left"
          },
          "content": [
            {
              "type": "text",
              "text": "We take great pride in presenting the \"Outstanding Achievement in Computer Science\" award to [Frung Fring]. This award celebrates their remarkable accomplishments and relentless pursuit of excellence within the field of computer science.\n",
              "styles": {}
            }
          ],
          "children": []
        },
        {
          "id": "0552ad2a-fbad-45db-a595-ccb8590d3034",
          "type": "paragraph",
          "props": {
            "textAlignment": "left"
          },
          "content": [
            {
              "type": "text",
              "text": "     [Frung Fring]'s innovative thinking, technical prowess, and dedication have not only propelled our organization forward but have also inspired peers and aspiring computer scientists. Their exceptional contributions, from [mention specific achievements or projects], have significantly impacted our industry and exemplify the highest standards of excellence.\n",
              "styles": {}
            }
          ],
          "children": []
        },
        {
          "id": "63784355-7869-46d5-aae3-8452018db196",
          "type": "paragraph",
          "props": {
            "textAlignment": "left"
          },
          "content": [
            {
              "type": "text",
              "text": "     Through their leadership, [Frung Fring] has brought forth a culture of innovation and continuous improvement. Their mentorship and willingness to share knowledge have further enriched our community of computer scientists.\nThis award, bestowed upon [Frung Fring], is a testament to their tireless efforts and the profound impact they've had on the world of computer science. We offer our heartfelt congratulations and express our gratitude for their outstanding contributions.",
              "styles": {}
            }
          ],
          "children": []
        }
    ],
  });
     
    return (
        <div className='w-full flex justify-center'>
        <div className="flex flex-col  justify-center gap-10 w-[90%] ]">
        <div className="flex flex-col gap-5">
            <p className="text-4xl ">Morbi habitasse felis nulla arcu, morbi ultricies Morbi habitasse felis nulla.</p>
            <p className="text-sm font-light ">16 Sep. 2023</p>
            <hr  className="my-5 w-full bg-gray-500" />
            </div>
            
            <div className='w-full flex items-center justify-center'>
            <Image src={pic} width={0} height={0} className=" w-96 h-96" alt="image moke up for show the reward item" />
            </div>
            <BlockNoteView editable={false} editor={editor} theme={lightDefaultTheme} className='mt-3'/>
        
            {/* <pre className="text-md font-light text-[#666666] text-wrap">{description}</pre> */}
        </div>

            </div>
    )
}