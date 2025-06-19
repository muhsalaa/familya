import { BoldIcon } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const BoldToolbar = () => {
  const { editor } = useToolbar();
  return (
    <Toggle
      pressed={editor?.isActive('bold')}
      onPressedChange={() => {
        editor?.chain().focus().toggleBold().run();
      }}
      disabled={!editor?.can().chain().focus().toggleBold().run()}
    >
      <BoldIcon className="h-4 w-4" />
    </Toggle>
  );
};

BoldToolbar.displayName = 'BoldToolbar';
