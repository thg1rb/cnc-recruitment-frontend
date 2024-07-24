'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

import { BiMessageSquareDots } from 'react-icons/bi';
import { CommentBox, CommentReplyBox } from './ui/card-menu';
import { CommentTextArea } from './comment-textarea';

export function CommentDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
        >
          <BiMessageSquareDots className='h-[1rem] w-[1rem]' />
        </Button>
      </DialogTrigger>
      <DialogContent className='sm:max-w-[590px] max-h-[80%] overflow-scroll'>
        <DialogHeader>
          <DialogTitle>Comment (12)</DialogTitle>
        </DialogHeader>

        <CommentTextArea />
        <CommentBox
          content='Impressive! Though it seems the drag feature could be improved. But
          overall it looks incredible. You’ve nailed the design and the
          responsiveness at various breakpoints works really well.'
        />
        <CommentReplyBox />
        <CommentBox
          content='Impressive! Though it seems the drag feature could be improved. But
          overall it looks incredible.'
        />
        <CommentBox
          content='Impressive! Though it seems the drag feature could be improved. But
          overall it looks incredible.Impressive! Though it seems the drag feature could be improved. But
          overall it looks incredible.Impressive! Though it seems the drag feature could be improved. But
          overall it looks incredible.'
        />
        {/* <div className="flex justify-center items-center h-20">
          <p className="muted">No comment.</p>
        </div> */}
      </DialogContent>
    </Dialog>
  );
}
