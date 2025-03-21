import { GetString } from '../../template-form/component/get-string';
import React from 'react';

/**
 * Comprehensive function to parse markdown text with support for:
 * - Bold (**text**)
 * - Italic (*text*)
 * - Strikethrough (~~text~~)
 * - Variables (**{{variable}}**)
 * - Newlines
 *
 * @param text The markdown text to parse
 * @returns JSX elements representing the parsed markdown
 */

interface ParseOptions {
  examples?: string[][];
}

export const parseBodyText = (
  text: string,
  options?: ParseOptions
): React.ReactNode[] => {
  if (!text) return [];

  // Track variable index for example matching
  let variableIndex = 0;
  const elements: React.ReactNode[] = [];
  let currentPosition = 0;

  // Main regex pattern (order is important)
  const regex =
    /(\{\{.*?\}\}|(\*\*\{\{.*?\}\}\*\*)|\*\*\*.*?\*\*\*|\*\*.*?\*\*|\*.*?\*|~~.*?~~|\n)/g;

  let match;
  let lastIndex = 0;

  while ((match = regex.exec(text)) !== null) {
    // Add preceding text if any
    if (match.index > lastIndex) {
      elements.push(text.slice(lastIndex, match.index));
    }

    const [fullMatch] = match;

    // Handle newlines first
    if (fullMatch === '\n') {
      elements.push(<br key={`br-${match.index}`} />);
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle variables in bold (**{{var}}**)
    if (fullMatch.startsWith('{{') && fullMatch.endsWith('}}')) {
      const variableContent = fullMatch.slice(2, -2).trim();

      const exampleValue =
        options?.examples?.[0]?.[variableIndex] || variableContent;

      elements.push(
        <span
          key={`var-${variableIndex}`}
          className="primary-font-semibold"
          style={{
            display: 'inline',
            backgroundColor: '#EAF8F2',
            paddingInline: '4px',
            fontSize: '14px',
            fontWeight: 500,
            width: 'fit-content',
            boxSizing: 'border-box',
            lineHeight: '20px',
            color: '#1E855A',
            borderRadius: '4px',
          }} // Prevent line breaks
        >
          {parseBodyText(exampleValue)}
        </span>
      );
      variableIndex++;
      lastIndex = regex.lastIndex;
      continue;
    }
    // Modified variable handling block
    if (fullMatch.includes('{{')) {
      // Extract variable name from any format
      const variableContent = fullMatch
        .replace(/\*\*/g, '') // Remove bold formatting
        .replace(/\*/g, '') // Remove italic formatting
        .replace(/\{\{/g, '')
        .replace(/\}\}/g, '')
        .trim();

      const exampleValue =
        options?.examples?.[0]?.[variableIndex] || variableContent;

      elements.push(
        <span
          key={`var-${variableIndex}`}
          className="primary-font-semibold"
          style={{
            display: 'inline',
            backgroundColor: '#EAF8F2',
            paddingInline: '4px',
            fontSize: '14px',
            fontWeight: 500,
            color: '#1E855A',
            borderRadius: '4px',
          }}
        >
          {exampleValue}
        </span>
      );
      variableIndex++;
      lastIndex = regex.lastIndex;
      continue;
    }
    // Handle bold+italic (***text***)
    if (fullMatch.startsWith('***')) {
      const content = fullMatch.slice(3, -3);
      elements.push(
        <strong key={`bi-${match.index}`}>
          <em>{parseBodyText(content, options)}</em>
        </strong>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle bold (**text**)
    if (fullMatch.startsWith('**')) {
      const content = fullMatch.slice(2, -2);
      elements.push(
        <strong key={`b-${match.index}`}>
          {parseBodyText(content, options)}
        </strong>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle italic (*text*)
    if (fullMatch.startsWith('*')) {
      const content = fullMatch.slice(1, -1);
      elements.push(
        <em key={`i-${match.index}`}>{parseBodyText(content, options)}</em>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle strikethrough (~~text~~)
    if (fullMatch.startsWith('~~')) {
      const content = fullMatch.slice(2, -2);
      elements.push(
        <s key={`s-${match.index}`}>{parseBodyText(content, options)}</s>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    lastIndex = regex.lastIndex;
  }

  // Add remaining text after last match
  if (lastIndex < text.length) {
    elements.push(text.slice(lastIndex));
  }

  return elements;
};
