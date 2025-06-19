import { ChevronDown } from 'lucide-react';
import React from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/cn';

import { useToolbar } from './toolbar-provider';

const levels = [1, 2, 3, 4] as const;

export const HeadingsToolbar = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => {
  const { editor } = useToolbar();
  const activeLevel = levels.find((level) =>
    editor?.isActive('heading', { level }),
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          type="button"
          className={cn(
            'h-8 w-max gap-1 px-3 font-normal',
            editor?.isActive('heading') && 'bg-accent',
            className,
          )}
          ref={ref}
          {...props}
        >
          {activeLevel ? `H${activeLevel}` : 'Normal'}
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem
          onClick={() => editor?.chain().focus().setParagraph().run()}
          className={cn(
            'flex items-center gap-2 h-fit',
            !editor?.isActive('heading') && 'bg-accent',
          )}
        >
          Normal
        </DropdownMenuItem>
        {levels.map((level) => (
          <DropdownMenuItem
            key={level}
            onClick={() =>
              editor?.chain().focus().toggleHeading({ level }).run()
            }
            className={cn(
              'flex items-center gap-2',
              editor?.isActive('heading', { level }) && 'bg-accent',
            )}
          >
            H{level}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});

HeadingsToolbar.displayName = 'HeadingsToolbar';
