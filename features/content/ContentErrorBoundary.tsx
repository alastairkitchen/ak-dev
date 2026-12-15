"use client";
import { Component, ReactNode } from "react";

export const CONTENT_ERROR_MESSAGE = "Failed to load content";

export class ContentLoadError extends Error {
  constructor(contentId?: string) {
    super(
      contentId
        ? `Content "${contentId}" failed to load`
        : "Content failed to load",
    );
    this.name = "ContentLoadError";
  }
}

type ContentErrorBoundaryProps = {
  children: ReactNode;
  fallback?: ReactNode;
  resetKey?: unknown;
};

type ContentErrorBoundaryState = { hasError: boolean };

export class ContentErrorBoundary extends Component<
  ContentErrorBoundaryProps,
  ContentErrorBoundaryState
> {
  state: ContentErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ContentErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: ContentErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <p role="alert">{CONTENT_ERROR_MESSAGE}</p>;
    }

    return this.props.children;
  }
}
