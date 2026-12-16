import type { CvSection } from "@/store/appSlice";

// Text box docs are plain text, modal docs are markdown.
export type ContentFormat = "txt" | "md";

export type ContentId =
  | "page.intro"
  | "textbox.intro"
  | `textbox.${CvSection}`
  | `modal.${CvSection}`
  // Paged modal: one doc per page, 1-based.
  | `modal.${CvSection}.${number}`;

export type ContentSource = {
  // Google Doc ID from .../document/d/<ID>/edit. null = not wired, no content.
  docId: string | null;
  format: ContentFormat;
};

// Docs must be shared as "Anyone with the link: Viewer".
// Partial: a section uses either `modal.<section>` or paged `modal.<section>.<n>`.
export const CONTENT_SOURCES: Partial<Record<ContentId, ContentSource>> = {
  // Intro section bio on the page (not the game's intro text box).
  "page.intro": {
    docId: "13KID-b2iI0vR5-X1L1PSPo3d7AzCb5nO9mW-JVTX_EY",
    format: "md",
  },
  "textbox.intro": {
    docId: "1GInY-2veyVS2hVscIcbB7UaSg8TJFJdVYV-is6xPmfw",
    format: "txt",
  },
  "textbox.summary": {
    docId: "17n1L48wWHTKProYAnYkkuCK4SMOQkCV2guf9TT-lRts",
    format: "txt",
  },
  "modal.summary": {
    docId: "1kzFFgilWqpSQL0CD1UA3dlzZ4eaRCy8s7mtTmc_YlF0",
    format: "md",
  },
  "textbox.experience": {
    docId: "1HLK7ggQQgRdxVkLfD3Ur_ZYYjdn5IXRC-IeO_XdWXvU",
    format: "txt",
  },
  "modal.experience.1": {
    docId: "1OCGhD7x4w3xixxjgCDQyEuXVJGaDdkYEnTZmHDXGjjw",
    format: "md",
  },
  "modal.experience.2": {
    docId: "1PNbCmaYwHAziheJwqNei1_GB7YFPjxRM94hfxbOTtM4",
    format: "md",
  },
  "modal.experience.3": {
    docId: "1sSRFqAIrrzRD9X3cGfGtvi7phpoHBAJWhjcNp8afL9s",
    format: "md",
  },
  "modal.experience.4": {
    docId: "1p4gdjiRN_Z-FZ_cPb0zPkp9XkTR5BvCjfSDryPQiKlU",
    format: "md",
  },
  "modal.experience.5": {
    docId: "1q7wWlUH5onsb2JlHUAL4_E1sKjp8ci-F0tzNiRFtEdc",
    format: "md",
  },
  "textbox.projects": {
    docId: "1_QZig_9pmETqH26LxQnduyG38dmcQPIEtzCMrBWOPHw",
    format: "txt",
  },
  "modal.projects.1": {
    docId: "192JeMblHVI9VMJnUtbAjg3ExZriWDGZvHAQz-K1awBY",
    format: "md",
  },
  "modal.projects.2": {
    docId: "1fgIX92CC7Q6zO8L3MH3MamTCf_toqgmoyGP-52eRq4w",
    format: "md",
  },
  "modal.projects.3": {
    docId: "1TEWB7NWJ8rmvwqsn1m_fZW0ySvk3w1aBKGdnXNeJ554",
    format: "md",
  },
  "textbox.education": {
    docId: "1na4FwYG7k_dokd8SVZA4vCTlr82c7eIFZL6Ry-GLnM4",
    format: "txt",
  },
  "modal.education": {
    docId: "16l7-8T_UqLJXlJ1D9CATX0wPq2ANex1UTqGzivScTKA",
    format: "md",
  },
  "textbox.skills": {
    docId: "1uYIcitX93diZhNVdeVmOcN1O9FkQ4tqCNxsBtTGhehE",
    format: "txt",
  },
  "modal.skills.1": {
    docId: "1PMGl7Hcn-7NdTW4qxgRb2KyAMV07remKnzmMKCdXb8s",
    format: "md",
  },
  "modal.skills.2": {
    docId: "1smb4i2oxvIxA5kAbM3p5CNGlizO8TFxAYstOT251My8",
    format: "md",
  },
};

// Page order for paged modals.
export const SKILLS_MODAL_PAGES: ContentId[] = [
  "modal.skills.1",
  "modal.skills.2",
];

export const EXPERIENCE_MODAL_PAGES: ContentId[] = [
  "modal.experience.1",
  "modal.experience.2",
  "modal.experience.3",
  "modal.experience.4",
  "modal.experience.5",
];

export const PROJECTS_MODAL_PAGES: ContentId[] = [
  "modal.projects.1",
  "modal.projects.2",
  "modal.projects.3",
];

export type ContentEntries = Partial<Record<ContentId, string>>;
