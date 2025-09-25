export const ROLES_KEY = "roles";
export const TIMESTAMP = "timestamptz";

export const typeSizes = {
  "image/jpeg": 10 * 1024 * 1024, // 10 MB limit for JPEG
  "image/jpg": 10 * 1024 * 1024, // 10 MB limit for JPEG
  "image/png": 10 * 1024 * 1024, // 10 MB limit for PNG
  "application/pdf": 100 * 1024 * 1024, // 100 MB limit for PDF
  "application/msword": 100 * 1024 * 1024, // 100 MB limit for word
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    100 * 1024 * 1024, // 100 MB limit for word
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
    100 * 1024 * 1024, // 100 MB limit for word
  "application/vnd.ms-excel": 100 * 1024 * 1024, // 100 MB limit for word
  "text/plain": 10 * 1024 * 1024, // 10 MB limit for text
  "video/mp4": 1024 * 1024 * 1024, // 1 GB limit for video
  "video/mpeg": 1024 * 1024 * 1024, // 1 GB limit for video
  "video/mov": 1024 * 1024 * 1024, // 1 GB limit for video
};

export const FILE_TYPE_MAP = {
  images: ["image/jpeg", "image/png", "image/jpg"],
  videos: ["video/mp4", "video/mkv", "video/mov"],
  documents: [
    "application/msword", // .doc
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
    "application/vnd.ms-excel", // .xls
    "application/pdf", // .pdf
    "text/plain", // .txt
  ],
};
