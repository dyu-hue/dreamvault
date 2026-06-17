export type Dream = {
  id: string;
  user_id: string;
  title: string | null;
  content: string;
  created_at: string;
  updated_at: string;
};

export type DreamInput = {
  title: string | null;
  content: string;
};

export function dreamTitle(dream: Pick<Dream, "title" | "content">) {
  const title = dream.title?.trim();
  return title || `${dream.content.trim().slice(0, 15)}${dream.content.trim().length > 15 ? "..." : ""}`;
}

export function dreamPreview(content: string) {
  const text = content.trim();
  return `${text.slice(0, 50)}${text.length > 50 ? "..." : ""}`;
}
