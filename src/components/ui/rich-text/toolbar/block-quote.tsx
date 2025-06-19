import { TextQuote } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const BlockquoteToolbar = () => {
  const { editor } = useToolbar();
  return (
    <Toggle
      pressed={editor?.isActive('blockquote')}
      onPressedChange={() => {
        editor?.chain().focus().toggleBlockquote().run();
      }}
      disabled={!editor?.can().chain().focus().toggleBlockquote().run()}
    >
      <TextQuote className="h-4 w-4" />
    </Toggle>
  );
};

BlockquoteToolbar.displayName = 'BlockquoteToolbar';
