'use client';
import { ThreadCard } from '@/components/ui/card-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
import { useState } from 'react';

export default function ThreadList() {
  return (
    <Tabs
      defaultValue='account'
      className='w-[400px]'
    >
      <TabsList>
        <TabsTrigger value='for-you'>For you</TabsTrigger>
        <TabsTrigger value='following'>Following</TabsTrigger>
        <TabsTrigger value='only-members'>Only members</TabsTrigger>
      </TabsList>

      <TabsContent value='for-you'>
        <ThreadCard />
      </TabsContent>

      <TabsContent value='following'>
        <ThreadCard />
      </TabsContent>

      <TabsContent value='only-members'>Only Member</TabsContent>
    </Tabs>
  );
}
