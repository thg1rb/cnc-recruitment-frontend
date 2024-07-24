'use client';

import '@blocknote/core/fonts/inter.css';
import { useCreateBlockNote } from '@blocknote/react';
import { BlockNoteView, lightDefaultTheme } from '@blocknote/mantine';
import '@blocknote/mantine/style.css';

interface BlockNoteEditorProps {
  initialContent?: any[];
  editable?: boolean;
  className?: string;
}

export default function BlockNoteEditor({
  initialContent = [],
  editable = true,
  className,
}: BlockNoteEditorProps) {
  const editor = useCreateBlockNote({
    initialContent: initialContent,
  });

  return (
    <BlockNoteView
      theme={lightDefaultTheme}
      editor={editor}
      className={className}
      editable={editable}
    />
  );
}
