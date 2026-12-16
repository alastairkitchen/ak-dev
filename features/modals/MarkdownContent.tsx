"use client";
import { useSelector } from "react-redux";
import { contentByIdSelector } from "@/store/contentSlice";
import type { ContentId } from "@/features/content/content-sources";
import { ContentLoadError } from "@/features/content/ContentErrorBoundary";
import { Markdown } from "@/features/content/Markdown";

type MarkdownContentProps = {
  contentId: ContentId;
};

export const MarkdownContent: React.FC<MarkdownContentProps> = ({
  contentId,
}) => {
  const markdown = useSelector(contentByIdSelector(contentId));

  if (!markdown) throw new ContentLoadError(contentId);

  return <Markdown>{markdown}</Markdown>;
};
