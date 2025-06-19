import { List } from 'lucide-react';

import { Toggle } from '@/components/ui/toggle';

import { useToolbar } from './toolbar-provider';

export const BulletListToolbar = () => {
  const { editor } = useToolbar();

  return (
    <Toggle
      pressed={editor?.isActive('bulletList')}
      onPressedChange={() => {
        editor?.chain().focus().toggleBulletList().run();
      }}
      disabled={!editor?.can().chain().focus().toggleBulletList().run()}
    >
      <List className="h-4 w-4" />
    </Toggle>
  );
};
