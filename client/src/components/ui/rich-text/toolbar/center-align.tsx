import { AlignCenter } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const CenterAlignToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive({ textAlign: 'center' })}
      onPressedChange={() => {
        editor?.chain().focus().setTextAlign('center').run();
      }}
      disabled={!editor?.can().chain().focus().setTextAlign('center').run()}
    >
      <AlignCenter className="h-4 w-4" />
    </Toggle>
  );
};
