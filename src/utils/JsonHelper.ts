//This helper reads any JSON file from src/API/TestResources/JsonTemplates (or any path you pass), deep-clones it so parallel/looped tests don't mutate shared state, and replaces "REPLACE_ME" values cleanly.

import * as fs from 'fs';
import * as path from 'path';

export class JsonHelper {
  private static readonly templatesDir = path.resolve(
    process.cwd(),
    'src/API/TestResources/JsonTemplates'
  );

  /**
   * Reads and parses a JSON file from an absolute/relative path or from JsonTemplates.
   */
  static readJson<T = Record<string, unknown>>(filePathOrName: string): T {
    const resolvedPath = fs.existsSync(filePathOrName)
      ? path.resolve(process.cwd(), filePathOrName)
      : path.join(this.templatesDir, filePathOrName);

    if (!fs.existsSync(resolvedPath)) {
      throw new Error(`JSON file not found at path: ${resolvedPath}`);
    }

    const rawContent = fs.readFileSync(resolvedPath, 'utf-8');
    return JSON.parse(rawContent) as T;
  }

  /**
   * Replaces `"REPLACE_ME"` values in a JSON template using ordered values or a key map.
   * - If `replacements` is a Record<string, unknown>, it matches by property key (e.g., { firstname: 'John', lastname: 'Kerala' }).
   * - If `replacements` is an array (e.g., ['John', 'Kerala']), it replaces `"REPLACE_ME"` occurrences in traversal order.
   */
  static buildPayloadFromTemplate<T = Record<string, unknown>>(
    templateFileName: string,
    replacements: Record<string, unknown> | unknown[],
    options: { strictNoUnreplaced?: boolean } = {}
  ): T {
    const template = this.readJson<unknown>(templateFileName);
    const cloned = structuredClone(template);

    let queueIndex = 0;
    const isArrayInput = Array.isArray(replacements);
    const mapInput = !isArrayInput ? replacements : undefined;

    const walk = (node: unknown, currentKey?: string): unknown => {
      if (Array.isArray(node)) {
        return node.map((item) => walk(item, currentKey));
      }

      if (node !== null && typeof node === 'object') {
        const obj = node as Record<string, unknown>;
        for (const key of Object.keys(obj)) {
          obj[key] = walk(obj[key], key);
        }
        return obj;
      }

      if (node === 'REPLACE_ME') {
        if (isArrayInput) {
          if (queueIndex < replacements.length) {
            return replacements[queueIndex++];
          }
          return node;
        }

        if (mapInput && currentKey && currentKey in mapInput) {
          return mapInput[currentKey];
        }
      }

      return node;
    };

    const result = walk(cloned) as T;

    if (options.strictNoUnreplaced) {
      const leftover = this.findUnreplacedKeys(result);
      if (leftover.length > 0) {
        throw new Error(
          `Unreplaced "REPLACE_ME" placeholders remaining in ${templateFileName} for keys: ${leftover.join(', ')}`
        );
      }
    }

    return result;
  }

  static findUnreplacedKeys(data: unknown, prefix = ''): string[] {
    const matches: string[] = [];

    if (Array.isArray(data)) {
      data.forEach((item, idx) => {
        matches.push(...this.findUnreplacedKeys(item, `${prefix}[${idx}]`));
      });
      return matches;
    }

    if (data !== null && typeof data === 'object') {
      for (const [key, val] of Object.entries(data as Record<string, unknown>)) {
        const nextPath = prefix ? `${prefix}.${key}` : key;
        if (val === 'REPLACE_ME') {
          matches.push(nextPath);
        } else {
          matches.push(...this.findUnreplacedKeys(val, nextPath));
        }
      }
    }

    return matches;
  }
}