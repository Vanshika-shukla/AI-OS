import { browserTool } from '../../tools/browser.tool.js';
import { fileTool } from '../../tools/file.tool.js';
import { codeTool } from '../../tools/code.tool.js';
import { apiTool } from '../../tools/api.tool.js';

export const toolService = {
  browser: browserTool,
  file: fileTool,
  code: codeTool,
  api: apiTool,
};
