import { ListOrdered } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const OrderedListToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive('orderedList')}
      onPressedChange={() => {
        editor?.chain().focus().toggleOrderedList().run();
      }}
      disabled={!editor?.can().chain().focus().toggleOrderedList().run()}
    >
      <ListOrdered className="h-4 w-4" />
    </Toggle>
  );
};
