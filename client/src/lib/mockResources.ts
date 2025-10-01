import type { Resource } from "../models/ResourceModel";

export const mockResources: Resource[] = [
  {
    id: 1,
    title: "Doc_technique.pdf",
    description: "Documentation technique pour projet",
    resource_type: "PDF",
    path: "/docs/tech.pdf",
    mime_type: "application/pdf",
    size: 1024,
    is_public: 0,
    creator_id: 1,
    parent_id: null,
    metadata: null,
    created_at: "2025-09-30T13:46:02.000Z",
    updated_at: "2025-09-30T13:46:02.000Z"
  },
  {
    id: 2,
    title: "Images",
    description: "Un dossier contenant des images",
    resource_type: "FOLDER",
    path: "",
    mime_type: "",
    size: 0,
    is_public: 1,
    creator_id: 1,
    parent_id: null,
    metadata: null,
    created_at: "2025-09-30T13:46:02.000Z",
    updated_at: "2025-09-30T13:46:02.000Z"
  },
  {
    id: 3,
    title: "Image_chat.png",
    description: "le + beau chat",
    resource_type: "IMAGE",
    path: "/images/le+beauchat.png",
    mime_type: "image/png",
    size: 1570,
    is_public: 0,
    creator_id: 2,
    parent_id: 2,
    metadata: null,
    created_at: "2025-10-01T11:55:50.000Z",
    updated_at: "2025-10-01T11:55:50.000Z"
  }
];