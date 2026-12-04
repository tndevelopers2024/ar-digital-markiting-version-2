"use client";
import { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import ImageExtension from "@tiptap/extension-image";
import { MediaPicker } from "./MediaPicker";

export function RichEditor({
  initial,
  onEdit,
}: {
  initial: string;
  onEdit: (html: string) => void;
}) {
  const [link, setLink] = useState<string | null>(null);
  const [linkError, setLinkError] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [alt, setAlt] = useState("");
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false },
        code: false,
        codeBlock: false,
      }),
      ImageExtension,
    ],
    content: initial,
    editorProps: {
      attributes: {
        class: "cms-writing cms-article-body",
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": "Article body",
      },
    },
    onUpdate: ({ editor }) => onEdit(editor.getHTML()),
  });
  if (!editor) return <p>Opening editor…</p>;
  const command = () => editor.chain().focus();
  const tools: [string, () => unknown][] = [
    ["Paragraph", () => command().setParagraph().run()],
    ["Heading 2", () => command().toggleHeading({ level: 2 }).run()],
    ["Heading 3", () => command().toggleHeading({ level: 3 }).run()],
    ["Bold", () => command().toggleBold().run()],
    ["Italic", () => command().toggleItalic().run()],
    ["Underline", () => command().toggleUnderline().run()],
    ["Bullets", () => command().toggleBulletList().run()],
    ["Numbered list", () => command().toggleOrderedList().run()],
    ["Quote", () => command().toggleBlockquote().run()],
    [
      "Link",
      () => {
        setLinkError("");
        setLink(editor.getAttributes("link").href || "");
      },
    ],
    [
      "Image",
      () => {
        const current = editor.getAttributes("image");
        setImage(current.src || "");
        setAlt(current.alt || "");
      },
    ],
    ["Undo", () => command().undo().run()],
    ["Redo", () => command().redo().run()],
  ];
  return (
    <div className="cms-rich">
      <div className="cms-tools" role="group" aria-label="Text formatting">
        {tools.map(([name, action]) => (
          <button
            key={name}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={action}
          >
            {name}
          </button>
        ))}
      </div>
      {link !== null && (
        <div className="cms-insert">
          <label>
            Link destination
            <input
              value={link}
              onChange={(e) => {
                setLink(e.target.value);
                setLinkError("");
              }}
              placeholder="https://"
              aria-invalid={Boolean(linkError)}
              aria-describedby={linkError ? "cms-link-error" : undefined}
            />
          </label>
          <button
            type="button"
            onClick={() => {
              const href = link.trim();
              if (!href) command().extendMarkRange("link").unsetLink().run();
              else if (/^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(href)) {
                const chain = command().extendMarkRange("link");
                if (editor.state.selection.empty && !editor.isActive("link"))
                  chain
                    .insertContent({
                      type: "text",
                      text: href,
                      marks: [{ type: "link", attrs: { href } }],
                    })
                    .run();
                else chain.setLink({ href }).run();
              } else {
                setLinkError(
                  "Start the link with https://, http://, mailto:, tel:, / (a page on this site) or #.",
                );
                return;
              }
              setLinkError("");
              setLink(null);
            }}
          >
            Apply link
          </button>
          <button
            type="button"
            onClick={() => {
              setLinkError("");
              setLink(null);
            }}
          >
            Cancel
          </button>
          {linkError && (
            <p id="cms-link-error" role="alert" className="cms-field-error">
              {linkError}
            </p>
          )}
        </div>
      )}
      {image !== null && (
        <div className="cms-insert">
          <MediaPicker label="Inline image" value={image} onChange={setImage} />
          <label>
            Image description
            <input value={alt} onChange={(e) => setAlt(e.target.value)} />
          </label>
          <button
            type="button"
            disabled={!image || !alt.trim()}
            onClick={() => {
              if (editor.isActive("image"))
                command().updateAttributes("image", { src: image, alt }).run();
              else command().setImage({ src: image, alt }).run();
              setImage(null);
            }}
          >
            Apply image
          </button>
          <button type="button" onClick={() => setImage(null)}>
            Cancel
          </button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
