import type { Editor } from '@tiptap/react';

import { BlockquoteToolbar } from '@/components/ui/rich-text/toolbar/block-quote';
import { BoldToolbar } from '@/components/ui/rich-text/toolbar/bold';
import { BulletListToolbar } from '@/components/ui/rich-text/toolbar/bullet-list';
import { CenterAlignToolbar } from '@/components/ui/rich-text/toolbar/center-align';
import { HeadingsToolbar } from '@/components/ui/rich-text/toolbar/headings';
import { ColorHighlightToolbar } from '@/components/ui/rich-text/toolbar/higlight';
import { ItalicToolbar } from '@/components/ui/rich-text/toolbar/italic';
import { LeftAlignToolbar } from '@/components/ui/rich-text/toolbar/left-align';
import { OrderedListToolbar } from '@/components/ui/rich-text/toolbar/ordered-list';
import { RightAlignToolbar } from '@/components/ui/rich-text/toolbar/right-align';
import { SeparatorHorizontalToolbar } from '@/components/ui/rich-text/toolbar/separator-horizontal';
import { TextColorToolbar } from '@/components/ui/rich-text/toolbar/text-color';
import { UnderlineToolbar } from '@/components/ui/rich-text/toolbar/underline';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

import { ToolbarProvider } from './toolbar-provider';

export const EditorToolbar = ({ editor }: { editor: Editor }) => {
  return (
    <div className="sticky border-b shrink-0 top-0 z-20 w-full bg-background">
      <ToolbarProvider editor={editor}>
        <ScrollArea className="h-fit py-2">
          <div className="flex items-center gap-1 px-2 h-9">
            <HeadingsToolbar />
            <BlockquoteToolbar />
            <Separator orientation="vertical" className="mx-1 max-h-7" />

            <BoldToolbar />
            <ItalicToolbar />
            <UnderlineToolbar />
            <Separator orientation="vertical" className="mx-1 max-h-7" />

            <BulletListToolbar />
            <OrderedListToolbar />
            <SeparatorHorizontalToolbar />
            <Separator orientation="vertical" className="mx-1 max-h-7" />

            <LeftAlignToolbar />
            <CenterAlignToolbar />
            <RightAlignToolbar />
            <Separator orientation="vertical" className="mx-1 max-h-7" />

            <ColorHighlightToolbar />
            <TextColorToolbar />
            <Separator orientation="vertical" className="mx-1 max-h-7" />
            <div className="flex-1" />
          </div>

          <ScrollBar className="hidden" orientation="horizontal" />
        </ScrollArea>
      </ToolbarProvider>
    </div>
  );
};
