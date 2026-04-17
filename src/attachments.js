import { readdirSync } from 'fs';
import path from 'path';

export const getAttachment = () => {
  const files = readdirSync("./file");

  if (!files.length) {
    throw new Error("No file found in /file folder");
  }

  const fileName = files[0];
  const filePath = path.join("./file", fileName);

  return {
    filename: fileName,
    path: filePath
  };
};