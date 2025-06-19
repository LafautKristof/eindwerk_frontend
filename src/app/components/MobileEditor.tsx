"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { useEffect, useState } from "react";
import Picker from "@emoji-mart/react";

interface Props {
    content: string;
    setContent: (value: string) => void;
}

export default function MobileEditor({ content, setContent }: Props) {
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const emojis = ["😀", "😎", "❤️", "🎉", "🔥", "😂", "👍", "😍", "😭", "🤔"];

    const editor = useEditor({
        extensions: [StarterKit, Underline],
        content,
        onUpdate({ editor }) {
            setContent(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: "min-h-[150px] p-3 text-base focus:outline-none dark:text-white text-black",
            },
        },
    });

    useEffect(() => {
        if (editor && content !== editor.getHTML()) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    if (!editor) return null;

    return (
        <div className="relative border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
            {/* Toolbar */}
            <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-600 px-2 py-1">
                <ToolbarButton
                    active={editor.isActive("bold")}
                    onClick={() => editor.chain().focus().toggleBold().run()}
                >
                    <strong>B</strong>
                </ToolbarButton>

                <ToolbarButton
                    active={editor.isActive("italic")}
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                >
                    <em>I</em>
                </ToolbarButton>

                <ToolbarButton
                    active={editor.isActive("underline")}
                    onClick={() =>
                        editor.chain().focus().toggleUnderline().run()
                    }
                >
                    <u>U</u>
                </ToolbarButton>

                <ToolbarButton
                    active={editor.isActive("bulletList")}
                    onClick={() =>
                        editor.chain().focus().toggleBulletList().run()
                    }
                >
                    • List
                </ToolbarButton>

                <ToolbarButton
                    active={editor.isActive("blockquote")}
                    onClick={() =>
                        editor.chain().focus().toggleBlockquote().run()
                    }
                >
                    “ Quote
                </ToolbarButton>

                <ToolbarButton
                    onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                >
                    😊
                </ToolbarButton>
            </div>

            {/* Emoji Picker */}
            {showEmojiPicker && (
                <div className="absolute z-50 top-12 left-2 bg-white dark:bg-gray-900 p-2 border rounded shadow grid grid-cols-5 gap-2">
                    {emojis.map((emoji) => (
                        <button
                            key={emoji}
                            onClick={() => {
                                editor
                                    .chain()
                                    .focus()
                                    .insertContent(emoji)
                                    .run();
                                setShowEmojiPicker(false);
                            }}
                            className="text-xl hover:scale-125 transition-transform"
                        >
                            {emoji}
                        </button>
                    ))}
                </div>
            )}

            {/* Editor content */}
            <EditorContent editor={editor} />
        </div>
    );
}

// 🧱 Toolbar button helper
function ToolbarButton({
    active,
    onClick,
    children,
}: {
    active?: boolean;
    onClick: () => void;
    children: React.ReactNode;
}) {
    return (
        <button
            onClick={onClick}
            type="button"
            className={`px-2 py-1 text-sm rounded ${
                active
                    ? "bg-gray-300 dark:bg-gray-700 font-semibold"
                    : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
        >
            {children}
        </button>
    );
}
