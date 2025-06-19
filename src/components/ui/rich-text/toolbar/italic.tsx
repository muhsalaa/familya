import { ItalicIcon } from 'lucide-react';
import React from 'react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const ItalicToolbar = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ children, ...props }, ref) => {
  const { editor } = useToolbar();
  return (
    <Toggle
      pressed={editor?.isActive('italic')}
      onPressedChange={() => {
        editor?.chain().focus().toggleItalic().run();
      }}
      disabled={!editor?.can().chain().focus().toggleItalic().run()}
      ref={ref}
      {...props}
    >
      {children ?? <ItalicIcon className="h-4 w-4" />}
    </Toggle>
  );
});

ItalicToolbar.displayName = 'ItalicToolbar';
