import clsx from 'clsx';
import { PaintBucket } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/cn';

import { useToolbar } from './toolbar-provider';

const HIGHLIGHT_COLORS = [
  { name: 'Default', color: 'var(--editor-highlight-default)' },
  { name: 'Gray', color: 'var(--editor-highlight-gray)' },
  { name: 'Lime', color: 'var(--editor-highlight-lime)' },
  { name: 'Pink', color: 'var(--editor-highlight-pink)' },
  { name: 'Yellow', color: 'var(--editor-highlight-yellow)' },
  { name: 'Green', color: 'var(--editor-highlight-green)' },
  { name: 'Blue', color: 'var(--editor-highlight-blue)' },
  { name: 'Purple', color: 'var(--editor-highlight-purple)' },
  { name: 'Red', color: 'var(--editor-highlight-red)' },
];

interface ColorHighlightButtonProps {
  color: string;
  isActive: boolean;
  onClick: () => void;
  name: string;
}

const ColorHighlightButton = ({
  color,
  isActive,
  onClick,
  name,
}: ColorHighlightButtonProps) => (
  <button
    onClick={onClick}
    className={clsx(
      'h-5 w-5 rounded flex items-center justify-center text-xs',
      isActive && 'outline outline-offset-2 outline-solid outline-primary',
      name === 'Default' && 'border',
    )}
    style={{
      backgroundColor: color,
    }}
    type="button"
  >
    A
  </button>
);

export const ColorHighlightToolbar = () => {
  const { editor } = useToolbar();

  const currentHighlight = editor?.getAttributes('highlight')?.color;

  const handleSetHighlight = (color: string) => {
    if (
      color === currentHighlight ||
      color === 'var(--editor-highlight-default)'
    ) {
      editor?.chain().focus().unsetHighlight().run();
    } else {
      editor?.chain().focus().toggleHighlight({ color }).run();
    }
  };

  const isDisabled = !editor?.can().chain().setHighlight().run();

  return (
    <Popover>
      <div className="relative h-full">
        <PopoverTrigger disabled={isDisabled} asChild>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className={cn(editor?.isActive('highlight') && 'bg-accent')}
          >
            <PaintBucket className="h-4 w-4" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="p-3 grid grid-cols-3 gap-3 w-fit"
        >
          {HIGHLIGHT_COLORS.map(({ name, color }) => (
            <ColorHighlightButton
              key={name}
              color={color}
              isActive={currentHighlight === color}
              onClick={() => handleSetHighlight(color)}
              name={name}
            />
          ))}
        </PopoverContent>
      </div>
    </Popover>
  );
};
