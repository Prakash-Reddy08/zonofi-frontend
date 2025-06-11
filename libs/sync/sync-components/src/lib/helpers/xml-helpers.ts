import { Parser, Builder } from 'xml2js';
import { decodeXML, encodeXML } from 'entities';

const shouldSanitizeTag = (tagName: string): boolean => /NAME/i.test(tagName);

const sanitizeObject = (obj: any): any => {
  if (typeof obj === 'string') {
    // Return strings as-is when no tag context
    return obj;
  } else if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  } else if (typeof obj === 'object' && obj !== null) {
    const result: Record<string, any> = {};
    for (const key in obj) {
      if (shouldSanitizeTag(key)) {
        if (typeof obj[key] === 'string') {
          // Decode first to avoid double encoding, then encode once
          result[key] = encodeXML(decodeXML(obj[key]));
        } else {
          result[key] = sanitizeObject(obj[key]);
        }
      } else {
        result[key] = sanitizeObject(obj[key]);
      }
    }
    return result;
  }
  return obj;
};

export const replaceXmlSpecialCharacters = async (
  xmlData: string
): Promise<string> => {
  if (!xmlData || typeof xmlData !== 'string') return '';

  try {
    const parser = new Parser({ explicitArray: false, mergeAttrs: true });
    const builder = new Builder({
      renderOpts: { pretty: false },
      xmldec: { version: '1.0', encoding: 'UTF-8' },
    });

    const parsed = await parser.parseStringPromise(xmlData);
    const sanitized = sanitizeObject(parsed);
    const rebuilt = builder.buildObject(sanitized);
    return rebuilt;
  } catch (error) {
    console.error('Error processing XML:', error);
    // Fallback to original XML string if parsing fails
    return xmlData;
  }
};
