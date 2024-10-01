'use client';
import '@blocknote/core/fonts/inter.css';
import {
  getDefaultReactSlashMenuItems,
  SuggestionMenuController,
  useCreateBlockNote,
} from '@blocknote/react';
import { BlockNoteView } from '@blocknote/mantine';
import '@blocknote/mantine/style.css';
import { useState } from 'react';
import { Block, BlockNoteEditor, filterSuggestionItems } from '@blocknote/core';
import { Button } from '@nextui-org/button';
import TextareaAutosize from 'react-textarea-autosize';
import { useForm, SubmitHandler } from 'react-hook-form';
import type { CreateAward } from '@/interface/Award';
import useCreateAward from '@/api/award/admin/useCreateAward';
import { useSession } from 'next-auth/react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

// Function to filter out unwanted menu items
const getCustomSlashMenuItems = (editor: BlockNoteEditor) => {
  const items = getDefaultReactSlashMenuItems(editor);
  const filteredItems = items.filter(
    (item) =>
      item.title !== 'Image' && item.title !== 'Video' && item.title !== 'Audio'
  );
  return filteredItems;
};
const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const formData = new FormData();
    if (event.target.files) {
        formData.append('File', event.target.files[0]);
        // console.log(typeof(formData.get('File'))); 
        console.log(event.target.files[0])
    }
};

export default function CreateAward() {
  const editor = useCreateBlockNote();
  const [blocks, setBlocks] = useState<Block[]>([]);
  const { data: session } = useSession();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CreateAward>();
  const create = useCreateAward();
  const handleCreate = async (data: CreateAward) => {
    await create.mutateAsync(data);
    console.log(data);
  };
  return (
    <>
      <div>
        {/* <h1 className='text-4xl font-semibold'>Create Award</h1> */}
        <form onSubmit={handleSubmit(handleCreate)}>
          <TextareaAutosize
            autoFocus
            placeholder='Award Title ....'
            className='w-full resize-none overflow-hidden bg-transparent text-4xl font-semibold focus:outline-none'
            required={true}
            {...register('titleTh')}
          />
          <div className='grid w-full max-w-sm items-center gap-1.5'>
            <Label htmlFor='picture'>Picture</Label>
            <Input
              id='picture'
              type='file'

            />
          </div>
          <BlockNoteView
            editor={editor}
            slashMenu={false}
          >
            {/* Custom Suggestion Menu */}
            <SuggestionMenuController
              triggerCharacter={'/'}
              getItems={async (query) =>
                filterSuggestionItems(getCustomSlashMenuItems(editor), query)
              }
            />
          </BlockNoteView>
          <input type="file" onChange={handleFileChange} />

          <Button
            type='submit'
            onClick={() => {

              const selection = [editor.document];
              console.log(selection);
            }}
          >
            test
          </Button>
        </form>
      </div>
    </>
  );
}
