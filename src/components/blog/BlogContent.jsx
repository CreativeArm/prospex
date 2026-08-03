import { sanitizeRichTextHtml, toEditorHtml } from "../../lib/richTextHelpers";

export default function BlogContent({ content }) {
  const html = sanitizeRichTextHtml(toEditorHtml(content));

  return (
    <div
      className="blog-prose space-y-6 break-words [overflow-wrap:anywhere] [&_a]:text-emerald-600 [&_a]:underline [&_a]:decoration-emerald-400/60 [&_a]:underline-offset-4 [&_a]:transition-colors hover:[&_a]:text-emerald-700 hover:[&_a]:decoration-emerald-500 [&_h1]:mb-4 [&_h1]:pt-4 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:leading-tight [&_h1]:text-slate-950 sm:[&_h1]:text-3xl md:[&_h1]:text-[2.3rem] [&_h2]:mb-4 [&_h2]:pt-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:leading-tight [&_h2]:text-slate-950 sm:[&_h2]:text-2xl md:[&_h2]:text-[2rem] [&_h3]:mb-3 [&_h3]:pt-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:leading-tight [&_h3]:text-slate-900 sm:[&_h3]:text-xl md:[&_h3]:text-[1.45rem] [&_img]:my-6 [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-2xl [&_img]:object-cover [&_li]:ml-5 [&_li]:list-disc [&_li]:text-sm [&_li]:leading-7 [&_li]:text-slate-700 sm:[&_li]:ml-6 sm:[&_li]:text-base sm:[&_li]:leading-8 [&_p]:mb-4 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-slate-700 sm:[&_p]:text-base sm:[&_p]:leading-8 md:[&_p]:text-lg [&_strong]:font-bold [&_u]:underline [&_u]:underline-offset-4 [&_pre]:my-6 [&_pre]:max-w-full [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:text-slate-100 [&_code]:break-all md:[&_code]:break-normal [&_table]:block [&_table]:w-full [&_table]:max-w-full [&_table]:overflow-x-auto md:[&_table]:table [&_iframe]:w-full [&_iframe]:max-w-full [&_iframe]:aspect-video [&_embed]:max-w-full [&_video]:max-w-full"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

