import fs from 'fs/promises';
import path from 'path';

export const fileTool = {
  async read(filePath) {
    return fs.readFile(path.resolve(filePath), 'utf-8');
  },

  async write(filePath, content) {
    await fs.mkdir(path.dirname(path.resolve(filePath)), { recursive: true });
    return fs.writeFile(path.resolve(filePath), content, 'utf-8');
  },

  async list(dirPath) {
    return fs.readdir(path.resolve(dirPath));
  },

  async remove(filePath) {
    return fs.unlink(path.resolve(filePath));
  },
};
