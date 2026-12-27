import { useEditorState, type ChainedCommands, type Editor } from '@tiptap/react';
import type { ReactElement } from 'react';

interface EditorToolbarProps {
  editor: Editor;
}

interface ToolbarItem {
  label: string;
  name: string;
  level?: 2;
  toggle: (chain: ChainedCommands) => ChainedCommands;
}

const ITEMS: ToolbarItem[] = [
  { label: 'Bold', name: 'bold', toggle: (c) => c.toggleBold() },
  { label: 'Italic', name: 'italic', toggle: (c) => c.toggleItalic() },
  { label: 'Heading', name: 'heading', level: 2, toggle: (c) => c.toggleHeading({ level: 2 }) },
  { label: 'Bullet list', name: 'bulletList', toggle: (c) => c.toggleBulletList() },
  { label: 'Numbered list', name: 'orderedList', toggle: (c) => c.toggleOrderedList() },
];

export function EditorToolbar({ editor }: EditorToolbarProps): ReactElement {
  const active = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      ITEMS.map(({ name, level }) => e.isActive(name, level ? { level } : {})),
  });

  return (
    <div className="toolbar" role="toolbar" aria-label="Formatting">
      {ITEMS.map(({ label, toggle }, i) => (
        <button
          key={label}
          type="button"
          aria-pressed={active[i]}
          onClick={() => toggle(editor.chain().focus()).run()}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
