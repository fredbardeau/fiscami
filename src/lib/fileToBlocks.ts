import { ContentBlock } from "./types";

const ACCEPTED_TYPES: Record<string, "image" | "document"> = {
  "image/jpeg": "image",
  "image/png": "image",
  "image/webp": "image",
  "image/gif": "image",
  "application/pdf": "document",
};

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function fileToBlocks(
  file: File
): Promise<{ blocks: ContentBlock[]; fileName: string } | null> {
  const category = ACCEPTED_TYPES[file.type];
  if (!category) {
    alert("Format non supporté. Formats acceptés : PDF, JPEG, PNG, WebP, GIF");
    return null;
  }

  const data = await fileToBase64(file);
  const blocks: ContentBlock[] = [];

  if (category === "image") {
    blocks.push({
      type: "image",
      source: {
        type: "base64",
        media_type: file.type as "image/jpeg" | "image/png" | "image/gif" | "image/webp",
        data,
      },
    });
  } else {
    blocks.push({
      type: "document",
      source: { type: "base64", media_type: "application/pdf", data },
    });
  }

  return { blocks, fileName: file.name };
}
