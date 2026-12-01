import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Link as LinkIcon,
  Unlink,
  Undo,
  Redo,
  Minus,
} from "lucide-react";

const RichTextEditor = ({
  value,
  onChange,
  placeholder = "Start writing your blog...",
}) => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        protocols: ["http", "https", "mailto"],
      }),
    ],

    content: value || "",

    editorProps: {
      attributes: {
        class:
          "tiptap-content min-h-[350px] px-5 py-4 text-sm text-[#536B89] outline-none",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "", {
        emitUpdate: false,
      });
    }
  }, [editor, value]);

  if (!editor) {
    return null;
  }

  const addLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL", previousUrl || "https://");

    if (url === null) return;

    if (url.trim() === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    try {
      const parsedUrl = new URL(url);

      if (!["http:", "https:", "mailto:"].includes(parsedUrl.protocol)) {
        alert("Only HTTP, HTTPS and mailto links are allowed.");
        return;
      }

      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    } catch {
      alert("Please enter a valid URL.");
    }
  };

  const ToolbarButton = ({
    onClick,
    active = false,
    disabled = false,
    title,
    children,
  }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`flex h-9 w-9 items-center justify-center rounded-lg transition ${
        active
          ? "bg-[#0CA6B7] text-white"
          : "text-[#536B89] hover:bg-[#EAF8F9]"
      } disabled:cursor-not-allowed disabled:opacity-40`}
    >
      {children}
    </button>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5EAF0] bg-white">
      {/* TOOLBAR */}
      <div className="flex flex-wrap items-center gap-1 border-b border-[#E5EAF0] bg-[#F7FAFC] p-3">
        <ToolbarButton
          title="Bold"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Italic"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Underline"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={17} />
        </ToolbarButton>

        <div className="mx-1 h-6 w-px bg-[#E5EAF0]" />

        <ToolbarButton
          title="Heading 1"
          active={editor.isActive("heading", { level: 1 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1 size={18} />
        </ToolbarButton>

        <ToolbarButton
          title="Heading 2"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 size={18} />
        </ToolbarButton>

        <ToolbarButton
          title="Heading 3"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <Heading3 size={18} />
        </ToolbarButton>

        <div className="mx-1 h-6 w-px bg-[#E5EAF0]" />

        <ToolbarButton
          title="Bullet List"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={18} />
        </ToolbarButton>

        <ToolbarButton
          title="Numbered List"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={18} />
        </ToolbarButton>

        <ToolbarButton
          title="Blockquote"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <Quote size={18} />
        </ToolbarButton>

        <div className="mx-1 h-6 w-px bg-[#E5EAF0]" />

        <ToolbarButton title="Add Link" onClick={addLink}>
          <LinkIcon size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Remove Link"
          disabled={!editor.isActive("link")}
          onClick={() => editor.chain().focus().unsetLink().run()}
        >
          <Unlink size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Horizontal Line"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <Minus size={18} />
        </ToolbarButton>

        <div className="mx-1 h-6 w-px bg-[#E5EAF0]" />

        <ToolbarButton
          title="Undo"
          disabled={!editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Redo"
          disabled={!editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo size={17} />
        </ToolbarButton>
      </div>

      {/* EDITOR */}
      <EditorContent editor={editor} />

      {/* FOOTER */}
      <div className="flex items-center justify-between border-t border-[#E5EAF0] bg-[#F7FAFC] px-4 py-2">
        <span className="text-xs text-[#8A9AAF]">
          {placeholder}
        </span>

        <span className="text-xs text-[#8A9AAF]">
          {editor.getText().length} characters
        </span>
      </div>
    </div>
  );
};

export default RichTextEditor;