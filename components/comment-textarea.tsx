'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const FormSchema = z.object({
  bio: z
    .string()
    .min(10, {
      message: 'Bio must be at least 10 characters.',
    })
    .max(160, {
      message: 'Bio must not be longer than 30 characters.',
    }),
});

export function CommentTextArea() {
  const form = useForm<z.infer<typeof FormSchema>>({});

  return (
    <div className='grid gap-4 py-1.5'>
      <div className='grid grid-cols-11 items-center gap-4'>
        <Avatar className='w-[35px] h-[35px]'>
          <AvatarImage
            src='https://github.com/shadcn.png'
            alt='@shadcn'
          />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <small>Username</small>
      </div>
      <Form {...form}>
        {/* <form onSubmit={form.handleSubmit(onSubmit)} className="w-2/3 space-y-6"> */}
        <form className='group space-y-6'>
          <FormField
            control={form.control}
            name='bio'
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Textarea
                    placeholder='Add a comment...'
                    className='resize-none'
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className='flex justify-end gap-2'>
            <Button
              variant='ghost'
              size='sm'
              className='hover:rounded-2xl text-gray-600 dark:text-gray-400'
            >
              Cancel
            </Button>
            <Button
              variant='opacity'
              type='submit'
              size='sm'
              className='rounded-2xl'
            >
              Comment
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
