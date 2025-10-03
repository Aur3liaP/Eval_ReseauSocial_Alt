export type Resource = {
  id: number;
  title: string;
  description: string;
  resource_type: "PDF" | "DOCUMENT" | "IMAGE" | "VIDEO" | "FOLDER";
  path: string;
  mime_type: string;
  size: number;
  is_public: 0 | 1;
  creator_id: number;
  parent_id: number | null;
  metadata: {
    tags?: string[];
    version?: string;
  } | null;
  created_at: string;
  updated_at: string;
};
