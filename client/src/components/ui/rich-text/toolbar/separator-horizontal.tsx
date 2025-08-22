import { SeparatorHorizontal } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const SeparatorHorizontalToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive('separatorHorizontal')}
      onPressedChange={() => {
        editor?.chain().focus().setHorizontalRule().run();
      }}
      disabled={!editor?.can().chain().focus().setHorizontalRule().run()}
    >
      <SeparatorHorizontal className="h-4 w-4" />
    </Toggle>
  );
};
