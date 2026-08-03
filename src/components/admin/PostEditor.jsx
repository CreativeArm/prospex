// src/components/admin/PostEditor.jsx
// Centre column: Core Identity fields + rich manuscript editor + publishing metadata.

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link,
  List,
  Pilcrow,
  Underline,
  X,
} from "lucide-react";
import Field from "./Field";
import { slugify } from "../../lib/blogSeed";
import { normalizeExternalImageUrl } from "../../lib/imageHelpers";
import { sanitizeRichTextHtml, toEditorHtml } from "../../lib/richTextHelpers";

const CATEGORIES = [
  { value: "AI", label: "Artificial Intelligence" },
  { value: "Design", label: "UI/UX Design" },
  { value: "Strategy", label: "Growth Strategy" },
  { value: "Engineering", label: "Engineering" },
  { value: "Blog", label: "Blog" },
];

const TOOLBAR_BUTTONS = [
  { label: "H1", icon: Heading1, action: "<h1>" },
  { label: "H2", icon: Heading2, action: "<h2>" },
  { label: "H3", icon: Heading3, action: "<h3>" },
  { label: "Body", icon: Pilcrow, action: "<p>" },
  { label: "Bold", icon: Bold, action: "bold" },
  { label: "Italic", icon: Italic, action: "italic" },
  { label: "Underline", icon: Underline, action: "underline" },
  { label: "Link", icon: Link, action: "link" },
  { label: "Image", icon: ImagePlus, action: "image" },
  { label: "List", icon: List, action: "ul" },
];

export default function PostEditor({
  form,
  setForm,
  onSubmit,
  error,
  isLightTheme,
}) {
  const editorRef = useRef(null);
  const [isEditorEmpty, setIsEditorEmpty] = useState(false);
  const [imageModal, setImageModal] = useState({
    open: false,
    url: "",
    alt: "",
  });
  const [linkModal, setLinkModal] = useState({
    open: false,
    url: "",
    text: "",
    targetBlank: true,
    existingLinkNode: null,
  });
  const savedRangeRef = useRef(null);

  const theme = isLightTheme
    ? {
        shell:
          "rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:p-10",
        error:
          "mb-6 rounded-xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700",
        border: "border-b border-slate-200 pb-6",
        title: "text-2xl font-bold tracking-tight text-slate-900",
        subtitle: "mt-1 text-sm text-slate-500",
        input:
          "w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-900 transition-all outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10",
        editorWrap:
          "overflow-hidden rounded-xl border border-slate-200 bg-white",
        toolbar: "flex flex-wrap gap-2 border-b border-slate-200 p-4",
        tool: "inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-950",
        placeholder:
          "pointer-events-none absolute left-8 top-8 text-lg text-slate-400",
        editor:
          "min-h-[30rem] w-full bg-transparent p-8 text-lg leading-relaxed text-slate-900 outline-none [&_a]:text-emerald-600 [&_a]:underline [&_a]:decoration-emerald-400/60 [&_a]:underline-offset-4 hover:[&_a]:text-emerald-700 [&_h1]:mb-4 [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:leading-tight [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:leading-tight [&_img]:my-6 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-slate-200 [&_img]:object-cover [&_li]:ml-6 [&_li]:list-disc [&_p]:mb-4 [&_strong]:font-bold [&_u]:underline [&_u]:underline-offset-4",
        panel:
          "grid gap-8 rounded-xl border border-slate-200 bg-slate-50 p-8 md:grid-cols-2",
        toggleIdle: "border border-slate-200 bg-white text-slate-500",
        checkboxWrap:
          "flex h-[54px] cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-white px-4",
        checkboxText: "text-sm font-semibold text-slate-700",
      }
    : {
        shell:
          "rounded-2xl border border-white/8 bg-[#0f141b] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.28)] lg:p-10",
        error:
          "mb-6 rounded-xl border border-rose-500/20 bg-rose-500/10 px-5 py-4 text-sm text-rose-300",
        border: "border-b border-white/8 pb-6",
        title: "text-2xl font-bold tracking-tight text-slate-100",
        subtitle: "mt-1 text-sm text-slate-500",
        input:
          "w-full rounded-xl border border-white/10 bg-[#12171f] px-4 py-3.5 text-sm text-slate-100 transition-all outline-none placeholder:text-slate-500 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10",
        editorWrap:
          "overflow-hidden rounded-xl border border-white/8 bg-[#12171f]",
        toolbar: "flex flex-wrap gap-2 border-b border-white/8 p-4",
        tool: "inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white",
        placeholder:
          "pointer-events-none absolute left-8 top-8 text-lg text-slate-500",
        editor:
          "min-h-[30rem] w-full bg-transparent p-8 text-lg leading-relaxed text-slate-100 outline-none [&_a]:text-emerald-400 [&_a]:underline [&_a]:decoration-emerald-500/60 [&_a]:underline-offset-4 hover:[&_a]:text-emerald-300 [&_h1]:mb-4 [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:leading-tight [&_h2]:mb-4 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h3]:mb-3 [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:leading-tight [&_img]:my-6 [&_img]:w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-white/10 [&_img]:object-cover [&_li]:ml-6 [&_li]:list-disc [&_p]:mb-4 [&_strong]:font-bold [&_u]:underline [&_u]:underline-offset-4",
        panel:
          "grid gap-8 rounded-xl border border-white/8 bg-white/[0.03] p-8 md:grid-cols-2",
        toggleIdle: "border border-white/10 bg-[#12171f] text-slate-500",
        checkboxWrap:
          "flex h-[54px] cursor-pointer items-center gap-3 rounded-lg border border-white/10 bg-[#12171f] px-4",
        checkboxText: "text-sm font-semibold text-slate-300",
      };

  useEffect(() => {
    if (!editorRef.current) return;

    const nextHtml = toEditorHtml(form.content);

    // Only overwrite the DOM when content changed from outside the editor
    // (e.g. initial load or external reset). When the change originated from
    // typing or Enter, sanitizeRichTextHtml produces the same string that
    // syncEditorContent already wrote, so we skip the innerHTML assignment
    // and leave the caret exactly where the user left it.
    const currentSanitized = sanitizeRichTextHtml(editorRef.current.innerHTML);
    if (currentSanitized === nextHtml) {
      setIsEditorEmpty(!editorRef.current.textContent.trim());
      return;
    }

    editorRef.current.innerHTML = nextHtml;
    setIsEditorEmpty(!editorRef.current.textContent.trim());
  }, [form.content]);

  function syncEditorContent() {
    if (!editorRef.current) return;

    const sanitized = sanitizeRichTextHtml(editorRef.current.innerHTML);

    // Do NOT write sanitized back to innerHTML here — that would destroy
    // the caret. The useEffect bails out when content is unchanged, so
    // writing to form state is safe and won't trigger a DOM reset.
    setIsEditorEmpty(!editorRef.current.textContent.trim());
    setForm((current) => ({ ...current, content: sanitized }));
  }

  function focusEditor() {
    editorRef.current?.focus();
  }

  function handleKeyDown(e) {
    if (e.key !== "Enter") return;
    if (e.shiftKey) return; // Shift+Enter → natural <br>

    e.preventDefault();

    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    range.deleteContents();

    // Find the nearest block-level ancestor inside the editor.
    let currentBlock = range.startContainer;
    while (currentBlock && currentBlock !== editorRef.current) {
      if (currentBlock.nodeType === Node.ELEMENT_NODE) {
        const tag = currentBlock.tagName.toLowerCase();
        if (["h1", "h2", "h3", "p", "li"].includes(tag)) break;
      }
      currentBlock = currentBlock.parentNode;
    }

    const isInsideHeading =
      currentBlock &&
      currentBlock !== editorRef.current &&
      /^h[1-3]$/.test(currentBlock.tagName?.toLowerCase());

    let targetNode;

    if (isInsideHeading) {
      // Split the heading: text after caret moves into a new <p>.
      const afterRange = document.createRange();
      afterRange.setStart(range.startContainer, range.startOffset);
      afterRange.setEnd(currentBlock, currentBlock.childNodes.length);
      const fragment = afterRange.extractContents();
      afterRange.deleteContents();

      const newP = document.createElement("p");
      if (fragment.textContent.length > 0) {
        newP.appendChild(fragment);
      } else {
        newP.appendChild(document.createElement("br"));
      }
      currentBlock.after(newP);
      targetNode = newP;
    } else {
      // Normal paragraph: insert a new <p> right after the caret.
      const newP = document.createElement("p");
      newP.appendChild(document.createElement("br"));
      range.insertNode(newP);
      targetNode = newP;
    }

    // Place caret inside the new block.
    const firstChild = targetNode.firstChild;
    const newRange = document.createRange();
    if (firstChild && firstChild.nodeName === "BR") {
      // Empty paragraph with a <br> — set caret before the BR.
      newRange.setStart(targetNode, 0);
    } else {
      newRange.setStart(firstChild || targetNode, 0);
    }
    newRange.collapse(true);
    selection.removeAllRanges();
    selection.addRange(newRange);

    syncEditorContent();
  }

  function runToolbarAction(action) {
    focusEditor();

    if (action === "bold" || action === "italic" || action === "underline") {
      document.execCommand(action, false);
      syncEditorContent();
      return;
    }

    if (action === "ul") {
      document.execCommand("insertUnorderedList", false);
      syncEditorContent();
      return;
    }

    if (action === "link") {
      const selection = window.getSelection();
      let existingAnchor = null;

      if (selection && selection.rangeCount) {
        savedRangeRef.current = selection.getRangeAt(0).cloneRange();

        let node = selection.anchorNode;
        while (node && node !== editorRef.current) {
          if (
            node.nodeType === Node.ELEMENT_NODE &&
            node.tagName.toLowerCase() === "a"
          ) {
            existingAnchor = node;
            break;
          }
          node = node.parentNode;
        }
      }

      if (existingAnchor) {
        setLinkModal({
          open: true,
          url: existingAnchor.getAttribute("href") || "",
          text: existingAnchor.textContent || "",
          targetBlank: existingAnchor.getAttribute("target") === "_blank",
          existingLinkNode: existingAnchor,
        });
      } else {
        const selectedText = selection ? selection.toString() : "";
        setLinkModal({
          open: true,
          url: "",
          text: selectedText,
          targetBlank: true,
          existingLinkNode: null,
        });
      }
      return;
    }

    if (action === "image") {
      // Save the current selection so we can restore it after the modal
      // steals focus, then insert the image at the original caret position.
      const selection = window.getSelection();
      if (selection && selection.rangeCount) {
        savedRangeRef.current = selection.getRangeAt(0).cloneRange();
      }
      setImageModal({ open: true, url: "", alt: "" });
      return;
    }

    document.execCommand("formatBlock", false, action);
    syncEditorContent();
  }

  function insertLinkFromModal() {
    const { url, text, targetBlank, existingLinkNode } = linkModal;
    const cleanUrl = url.trim();
    if (!cleanUrl) {
      setLinkModal({
        open: false,
        url: "",
        text: "",
        targetBlank: true,
        existingLinkNode: null,
      });
      return;
    }

    const linkText = text.trim() || cleanUrl;

    if (existingLinkNode && editorRef.current?.contains(existingLinkNode)) {
      existingLinkNode.setAttribute("href", cleanUrl);
      existingLinkNode.textContent = linkText;
      if (targetBlank) {
        existingLinkNode.setAttribute("target", "_blank");
        existingLinkNode.setAttribute("rel", "noopener noreferrer");
      } else {
        existingLinkNode.removeAttribute("target");
        existingLinkNode.removeAttribute("rel");
      }
    } else {
      if (savedRangeRef.current) {
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(savedRangeRef.current);
        savedRangeRef.current = null;
      }

      editorRef.current?.focus();

      const a = document.createElement("a");
      a.href = cleanUrl;
      a.textContent = linkText;
      if (targetBlank) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      const selection = window.getSelection();
      if (selection && selection.rangeCount) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        range.insertNode(a);
        range.setStartAfter(a);
        range.collapse(true);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }

    syncEditorContent();
    setLinkModal({
      open: false,
      url: "",
      text: "",
      targetBlank: true,
      existingLinkNode: null,
    });
  }

  function removeLinkFromModal() {
    const { existingLinkNode } = linkModal;
    if (existingLinkNode && editorRef.current?.contains(existingLinkNode)) {
      const textNode = document.createTextNode(existingLinkNode.textContent);
      existingLinkNode.parentNode.replaceChild(textNode, existingLinkNode);
      syncEditorContent();
    }
    setLinkModal({
      open: false,
      url: "",
      text: "",
      targetBlank: true,
      existingLinkNode: null,
    });
  }

  function insertImageFromModal() {
    const { url, alt } = imageModal;
    const normalizedUrl = normalizeExternalImageUrl(url);
    if (!normalizedUrl) {
      setImageModal({ open: false, url: "", alt: "" });
      return;
    }

    // Restore saved caret position before inserting.
    if (savedRangeRef.current) {
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(savedRangeRef.current);
      savedRangeRef.current = null;
    }

    editorRef.current?.focus();

    // Build the img element directly so we can set alt text too.
    const img = document.createElement("img");
    img.src = normalizedUrl;
    img.alt = alt || "";

    const selection = window.getSelection();
    if (selection && selection.rangeCount) {
      const range = selection.getRangeAt(0);
      range.deleteContents();
      range.insertNode(img);
      range.setStartAfter(img);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }

    syncEditorContent();
    setImageModal({ open: false, url: "", alt: "" });
  }

  return (
    <section>
      <div className={theme.shell}>
        {error && <div className={theme.error}>{error}</div>}

        <form onSubmit={onSubmit} className="space-y-12">
          <div className="space-y-8">
            <div className={theme.border}>
              <h2 className={theme.title}>Core Identity</h2>
              <p className={theme.subtitle}>
                Define the narrative and URL structure.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Article Title" wide>
                <input
                  type="text"
                  className={`${theme.input} text-lg font-semibold`}
                  value={form.title}
                  placeholder="Enter a compelling title..."
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                      slug: slugify(e.target.value),
                    })
                  }
                />
              </Field>

              <Field
                label="URL Slug"
                hint="Automatically generated from title."
              >
                <input
                  type="text"
                  className={theme.input}
                  value={form.slug}
                  onChange={(e) =>
                    setForm({ ...form, slug: slugify(e.target.value) })
                  }
                />
              </Field>

              <Field label="Primary Category">
                <select
                  className={theme.input}
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  {CATEGORIES.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Brief Summary" wide>
                <textarea
                  rows="3"
                  className={theme.input}
                  placeholder="Write a hooks-heavy excerpt for the preview card..."
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm({ ...form, excerpt: e.target.value })
                  }
                />
              </Field>
            </div>
          </div>

          <div className="space-y-8 pt-4">
            <div className={theme.border}>
              <h2 className={theme.title}>Manuscript</h2>
              <p className={theme.subtitle}>
                Use the toolbar to style the current heading, paragraph,
                selection, or insert inline images.
              </p>
            </div>

            <div className={theme.editorWrap}>
              <div className={theme.toolbar}>
                {TOOLBAR_BUTTONS.map((button) => {
                  const Icon = button.icon;

                  return (
                    <button
                      key={button.action}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => runToolbarAction(button.action)}
                      className={theme.tool}
                    >
                      <Icon size={14} />
                      {button.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative">
                {isEditorEmpty && (
                  <div className={theme.placeholder}>
                    Start writing here, then use the toolbar for headings, text
                    styling, images, and lists...
                  </div>
                )}

                <div
                  ref={editorRef}
                  contentEditable
                  suppressContentEditableWarning
                  onKeyDown={handleKeyDown}
                  onInput={syncEditorContent}
                  onBlur={syncEditorContent}
                  className={theme.editor}
                />
              </div>
            </div>
          </div>

          <div className={theme.panel}>
            <Field label="Author Name">
              <input
                type="text"
                placeholder="Name"
                className={theme.input}
                value={form.authorName}
                onChange={(e) =>
                  setForm({ ...form, authorName: e.target.value })
                }
              />
            </Field>

            <Field
              label="Cover Visual (URL)"
              hint="You can paste an Unsplash page link or a direct image URL."
            >
              <input
                type="url"
                placeholder="Unsplash or CDN link"
                className={theme.input}
                value={form.coverImage}
                onChange={(e) =>
                  setForm({ ...form, coverImage: e.target.value })
                }
                onBlur={(e) =>
                  setForm({
                    ...form,
                    coverImage: normalizeExternalImageUrl(e.target.value),
                  })
                }
              />
            </Field>

            <Field label="Publishing Status">
              <div className="flex gap-4">
                {[
                  { value: "draft", label: "Draft" },
                  { value: "published", label: "Published" },
                ].map((status) => (
                  <button
                    key={status.value}
                    type="button"
                    onClick={() => setForm({ ...form, status: status.value })}
                    className={`flex-1 rounded-lg py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                      form.status === status.value
                        ? status.value === "published"
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-slate-200 text-slate-950"
                        : theme.toggleIdle
                    }`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Featured Post">
              <label className={theme.checkboxWrap}>
                <input
                  type="checkbox"
                  className="h-5 w-5 rounded border-white/20 bg-transparent text-emerald-500 focus:ring-emerald-500"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                <span className={theme.checkboxText}>
                  Promote to Hero Section
                </span>
              </label>
            </Field>
          </div>
        </form>
      </div>
      {/* Image Insert Modal */}
      {imageModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
          }}
          onClick={(e) =>
            e.target === e.currentTarget &&
            setImageModal({ open: false, url: "", alt: "" })
          }
        >
          <div
            className={`w-full max-w-lg rounded-2xl shadow-2xl ${
              isLightTheme
                ? "border border-slate-200 bg-white"
                : "border border-white/10 bg-[#0f141b]"
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between border-b px-6 py-5 ${isLightTheme ? "border-slate-200" : "border-white/8"}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${isLightTheme ? "bg-emerald-50" : "bg-emerald-500/10"}`}
                >
                  <ImagePlus size={16} className="text-emerald-500" />
                </div>
                <div>
                  <h3
                    className={`text-sm font-bold ${isLightTheme ? "text-slate-900" : "text-slate-100"}`}
                  >
                    Insert Image
                  </h3>
                  <p
                    className={`text-xs ${isLightTheme ? "text-slate-500" : "text-slate-500"}`}
                  >
                    Paste a URL or Unsplash link
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setImageModal({ open: false, url: "", alt: "" })}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isLightTheme
                    ? "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    : "text-slate-500 hover:bg-white/8 hover:text-slate-300"
                }`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 p-6">
              {/* URL input */}
              <div className="space-y-1.5">
                <label
                  className={`text-xs font-semibold uppercase tracking-widest ${isLightTheme ? "text-slate-500" : "text-slate-500"}`}
                >
                  Image URL
                </label>
                <div className="relative">
                  <Link
                    size={14}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${isLightTheme ? "text-slate-400" : "text-slate-500"}`}
                  />
                  <input
                    autoFocus
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={imageModal.url}
                    onChange={(e) =>
                      setImageModal((m) => ({ ...m, url: e.target.value }))
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" && insertImageFromModal()
                    }
                    className={`w-full rounded-xl py-3 pl-9 pr-4 text-sm outline-none transition-all ${
                      isLightTheme
                        ? "border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        : "border border-white/10 bg-white/[0.03] text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10"
                    }`}
                  />
                </div>
              </div>

              {/* Alt text input */}
              <div className="space-y-1.5">
                <label
                  className={`text-xs font-semibold uppercase tracking-widest ${isLightTheme ? "text-slate-500" : "text-slate-500"}`}
                >
                  Alt Text{" "}
                  <span
                    className={`normal-case tracking-normal font-normal ${isLightTheme ? "text-slate-400" : "text-slate-600"}`}
                  >
                    (optional)
                  </span>
                </label>
                <input
                  type="text"
                  placeholder="Describe the image for accessibility..."
                  value={imageModal.alt}
                  onChange={(e) =>
                    setImageModal((m) => ({ ...m, alt: e.target.value }))
                  }
                  onKeyDown={(e) => e.key === "Enter" && insertImageFromModal()}
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all ${
                    isLightTheme
                      ? "border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                      : "border border-white/10 bg-white/[0.03] text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10"
                  }`}
                />
              </div>

              {/* Live preview */}
              {imageModal.url && (
                <div
                  className={`overflow-hidden rounded-xl border ${isLightTheme ? "border-slate-200 bg-slate-50" : "border-white/8 bg-white/[0.02]"}`}
                >
                  <img
                    src={imageModal.url}
                    alt={imageModal.alt || "Preview"}
                    className="max-h-48 w-full object-cover"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.target.style.display = "block";
                    }}
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className={`flex items-center justify-end gap-3 border-t px-6 py-4 ${isLightTheme ? "border-slate-200" : "border-white/8"}`}
            >
              <button
                type="button"
                onClick={() => setImageModal({ open: false, url: "", alt: "" })}
                className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isLightTheme
                    ? "text-slate-600 hover:bg-slate-100"
                    : "text-slate-400 hover:bg-white/8"
                }`}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={insertImageFromModal}
                disabled={!imageModal.url.trim()}
                className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Insert Image
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Insert/Edit Modal */}
      {linkModal.open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(4px)",
          }}
          onClick={(e) =>
            e.target === e.currentTarget &&
            setLinkModal({
              open: false,
              url: "",
              text: "",
              targetBlank: true,
              existingLinkNode: null,
            })
          }
        >
          <div
            className={`w-full max-w-lg rounded-2xl shadow-2xl ${
              isLightTheme
                ? "border border-slate-200 bg-white"
                : "border border-white/10 bg-[#0f141b]"
            }`}
          >
            {/* Header */}
            <div
              className={`flex items-center justify-between border-b px-6 py-5 ${
                isLightTheme ? "border-slate-200" : "border-white/8"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    isLightTheme ? "bg-emerald-50" : "bg-emerald-500/10"
                  }`}
                >
                  <Link size={16} className="text-emerald-500" />
                </div>
                <div>
                  <h3
                    className={`text-sm font-bold ${
                      isLightTheme ? "text-slate-900" : "text-slate-100"
                    }`}
                  >
                    {linkModal.existingLinkNode
                      ? "Edit Hyperlink"
                      : "Insert Hyperlink"}
                  </h3>
                  <p
                    className={`text-xs ${
                      isLightTheme ? "text-slate-500" : "text-slate-500"
                    }`}
                  >
                    Add or update link URL and anchor text
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setLinkModal({
                    open: false,
                    url: "",
                    text: "",
                    targetBlank: true,
                    existingLinkNode: null,
                  })
                }
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                  isLightTheme
                    ? "text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    : "text-slate-500 hover:bg-white/8 hover:text-slate-300"
                }`}
              >
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-4 p-6">
              <div className="space-y-1.5">
                <label
                  className={`text-xs font-semibold uppercase tracking-widest ${
                    isLightTheme ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  Link Text / Anchor
                </label>
                <input
                  type="text"
                  placeholder="Text to display..."
                  value={linkModal.text}
                  onChange={(e) =>
                    setLinkModal((m) => ({ ...m, text: e.target.value }))
                  }
                  className={`w-full rounded-xl px-4 py-3 text-sm outline-none transition-all ${
                    isLightTheme
                      ? "border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                      : "border border-white/10 bg-white/[0.03] text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10"
                  }`}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className={`text-xs font-semibold uppercase tracking-widest ${
                    isLightTheme ? "text-slate-500" : "text-slate-500"
                  }`}
                >
                  Target URL
                </label>
                <div className="relative">
                  <Link
                    size={14}
                    className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      isLightTheme ? "text-slate-400" : "text-slate-500"
                    }`}
                  />
                  <input
                    autoFocus
                    type="url"
                    placeholder="https://example.com"
                    value={linkModal.url}
                    onChange={(e) =>
                      setLinkModal((m) => ({ ...m, url: e.target.value }))
                    }
                    onKeyDown={(e) =>
                      e.key === "Enter" && insertLinkFromModal()
                    }
                    className={`w-full rounded-xl py-3 pl-9 pr-4 text-sm outline-none transition-all ${
                      isLightTheme
                        ? "border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
                        : "border border-white/10 bg-white/[0.03] text-slate-100 placeholder:text-slate-600 focus:border-emerald-500/60 focus:ring-4 focus:ring-emerald-500/10"
                    }`}
                  />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 pt-1">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/20 text-emerald-500 focus:ring-emerald-500"
                  checked={linkModal.targetBlank}
                  onChange={(e) =>
                    setLinkModal((m) => ({
                      ...m,
                      targetBlank: e.target.checked,
                    }))
                  }
                />
                <span
                  className={`text-xs font-medium ${
                    isLightTheme ? "text-slate-700" : "text-slate-300"
                  }`}
                >
                  Open link in new tab (`target="_blank"`)
                </span>
              </label>
            </div>

            {/* Footer */}
            <div
              className={`flex items-center justify-between border-t px-6 py-4 ${
                isLightTheme ? "border-slate-200" : "border-white/8"
              }`}
            >
              <div>
                {linkModal.existingLinkNode && (
                  <button
                    type="button"
                    onClick={removeLinkFromModal}
                    className="text-xs font-semibold text-rose-500 hover:text-rose-600"
                  >
                    Remove Link
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLinkModal({
                      open: false,
                      url: "",
                      text: "",
                      targetBlank: true,
                      existingLinkNode: null,
                    })
                  }
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    isLightTheme
                      ? "text-slate-600 hover:bg-slate-100"
                      : "text-slate-400 hover:bg-white/8"
                  }`}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={insertLinkFromModal}
                  disabled={!linkModal.url.trim()}
                  className="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {linkModal.existingLinkNode ? "Update Link" : "Insert Link"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
