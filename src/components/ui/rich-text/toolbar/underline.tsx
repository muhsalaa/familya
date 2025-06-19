import { UnderlineIcon } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const UnderlineToolbar = () => {
  const { editor } = useToolbar();
  return (
    <Toggle
      pressed={editor?.isActive('underline')}
      onPressedChange={() => {
        editor?.chain().focus().toggleUnderline().run();
      }}
      disabled={!editor?.can().chain().focus().toggleUnderline().run()}
    >
      <UnderlineIcon className="h-4 w-4" />
    </Toggle>
  );
};

UnderlineToolbar.displayName = 'UnderlineToolbar';
