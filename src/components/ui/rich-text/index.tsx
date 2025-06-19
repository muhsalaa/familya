import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { EditorToolbar } from '@/components/ui/rich-text/toolbar/editor-toolbar';

const extensions = [
  StarterKit,
  Underline,
  TextAlign.configure({ types: ['heading', 'paragraph'] }),
  Highlight.configure({
    multicolor: true,
  }),
  TextStyle,
  Color.configure({
    types: ['textStyle'],
  }),
];

const RichText = ({
  content,
  onChange,
  disabled,
}: {
  content: string;
  onChange: (content: string) => void;
  disabled?: boolean;
}) => {
  const editor = useEditor({
    extensions,
    content,
    editorProps: {
      attributes: {
        class: 'prose-wrapper w-full focus:outline-none px-3 py-2 break-all ',
      },
    },
    editable: !disabled,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  return (
    <div
      aria-disabled={disabled}
      className="relative flex flex-col overflow-y-auto h-72 border text-base border-input aria-invalid:border-destructive aria-disabled:cursor-not-allowed transition-[color,box-shadow] aria-disabled:opacity-50 rounded-md shadow-xs bg-transparent dark:bg-input/30 dark:aria-invalid:ring-destructive/40 aria-invalid:ring-destructive/20"
    >
      <EditorToolbar editor={editor!} />
      <EditorContent
        className="flex field-sizing-content w-full flex-1"
        editor={editor}
      />
    </div>
  );
};

export default RichText;
