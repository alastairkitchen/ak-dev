"use client";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { useSelector } from "react-redux";
import { contentByIdSelector } from "@/store/contentSlice";
import type { ContentId } from "@/features/content/content-sources";
import { ContentLoadError } from "@/features/content/ContentErrorBoundary";

const components: Components = {
  h1: ({ children }) => (
    <h2 className="mt-6 mb-2 text-2xl font-semibold first:mt-0">{children}</h2>
  ),
  h2: ({ children }) => (
    <h3 className="mt-6 mb-2 text-xl font-semibold first:mt-0">{children}</h3>
  ),
  h3: ({ children }) => (
    <h3 className="mt-6 mb-2 text-lg font-semibold first:mt-0">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-4 mb-2 font-semibold first:mt-0">{children}</h4>
  ),
  p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
  ul: ({ children }) => (
    <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-3 list-decimal space-y-1 pl-5">{children}</ol>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline underline-offset-2 hover:opacity-80"
    >
      {children}
    </a>
  ),
  hr: () => <hr className="my-4 border-border" />,
};

type MarkdownContentProps = {
  contentId: ContentId;
};

export const MarkdownContent: React.FC<MarkdownContentProps> = ({
  contentId,
}) => {
  const markdown = useSelector(contentByIdSelector(contentId));

  if (!markdown) throw new ContentLoadError(contentId);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
      {markdown}
    </ReactMarkdown>
  );
};
