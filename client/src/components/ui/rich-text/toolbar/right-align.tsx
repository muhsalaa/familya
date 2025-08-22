import { AlignRight } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const RightAlignToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive({ textAlign: 'right' })}
      onPressedChange={() => {
        editor?.chain().focus().setTextAlign('right').run();
      }}
      disabled={!editor?.can().chain().focus().setTextAlign('right').run()}
    >
      <AlignRight className="h-4 w-4" />
    </Toggle>
  );
};
