import { AlignLeft } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const LeftAlignToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive({ textAlign: 'left' })}
      onPressedChange={() => {
        editor?.chain().focus().setTextAlign('left').run();
      }}
      disabled={!editor?.can().chain().focus().setTextAlign('left').run()}
    >
      <AlignLeft className="h-4 w-4" />
    </Toggle>
  );
};
