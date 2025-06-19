import clsx from 'clsx';
import { Brush } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/cn';

import { useToolbar } from './toolbar-provider';

const TEXT_COLORS = [
  { name: 'Default', color: 'var(--editor-text-default)' },
  { name: 'Gray', color: 'var(--editor-text-gray)' },
  { name: 'Lime', color: 'var(--editor-text-lime)' },
  { name: 'Pink', color: 'var(--editor-text-pink)' },
  { name: 'Yellow', color: 'var(--editor-text-yellow)' },
  { name: 'Green', color: 'var(--editor-text-green)' },
  { name: 'Blue', color: 'var(--editor-text-blue)' },
  { name: 'Purple', color: 'var(--editor-text-purple)' },
  { name: 'Red', color: 'var(--editor-text-red)' },
];

interface ColorTextButtonProps {
  color: string;
  isActive: boolean;
  onClick: () => void;
  name: string;
}

const ColorTextButton = ({
  color,
  isActive,
  onClick,
  name,
}: ColorTextButtonProps) => (
  <button
    onClick={onClick}
    className={clsx(
      'h-5 w-5 rounded flex items-center justify-center text-xs border',
      isActive && 'outline outline-offset-2 outline-solid outline-primary',
      name === 'Default' && '!text-foreground',
    )}
    style={{
      color,
    }}
    type="button"
  >
    A
  </button>
);

export const TextColorToolbar = () => {
  const { editor } = useToolbar();

  const currentColor = editor?.getAttributes('textStyle')?.color;

  const handleSetColor = (color: string) => {
    if (color === currentColor || color === 'var(--editor-text-default)') {
      editor?.chain().focus().unsetColor().run();
    } else {
      editor?.chain().focus().setColor(color).run();
    }
  };

  const isDisabled = !editor?.can().chain().setColor(currentColor).run();

  return (
    <Popover>
      <div className="relative h-full">
        <PopoverTrigger disabled={isDisabled} asChild>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className={cn(editor?.isActive('textStyle') && 'bg-accent')}
          >
            <Brush className="h-4 w-4" />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          align="end"
          className="p-3 grid grid-cols-3 gap-3 w-fit"
        >
          {TEXT_COLORS.map(({ name, color }) => (
            <ColorTextButton
              key={name}
              color={color}
              isActive={currentColor === color}
              onClick={() => handleSetColor(color)}
              name={name}
            />
          ))}
        </PopoverContent>
      </div>
    </Popover>
  );
};
