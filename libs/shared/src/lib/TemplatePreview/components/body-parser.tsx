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

  const regex =
    /(\*\{\{.*?\}\}\*|_\{\{.*?\}\}_|~\{\{.*?\}\}~|\{\{.*?\}\}|\*.*?\*|_.*?_|~.*?~|\n)/g;

  const variableStyle = {
    display: 'inline',
    backgroundColor: '#EAF8F2',
    paddingInline: '4px',
    fontSize: '14px',
    fontWeight: 500,
    color: '#1E855A',
    borderRadius: '4px',
  };

  let match;
  let lastIndex = 0;

  while ((match = regex.exec(text)) !== null) {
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

    // Handle styled variables
    if (
      (fullMatch.startsWith('*{{') && fullMatch.endsWith('}}*')) ||
      (fullMatch.startsWith('_{{') && fullMatch.endsWith('}}_')) ||
      (fullMatch.startsWith('~{{') && fullMatch.endsWith('}}~'))
    ) {
      const styleType = fullMatch[0];
      const inner = fullMatch.slice(1, -1); // Remove wrapping symbols
      const variableContent = inner.slice(2, -2).trim();
      const exampleValue =
        options?.examples?.[0]?.[variableIndex] || variableContent;

      const styledVariable = (
        <span key={`var-${variableIndex}`} style={variableStyle}>
          {exampleValue}
        </span>
      );

      // Wrap with appropriate style
      if (styleType === '*') {
        elements.push(
          <strong key={`strong-${variableIndex}`}>{styledVariable}</strong>
        );
      } else if (styleType === '_') {
        elements.push(<em key={`em-${variableIndex}`}>{styledVariable}</em>);
      } else if (styleType === '~') {
        elements.push(<s key={`s-${variableIndex}`}>{styledVariable}</s>);
      }

      variableIndex++;
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle regular variables
    if (fullMatch.startsWith('{{') && fullMatch.endsWith('}}')) {
      const variableContent = fullMatch.slice(2, -2).trim();
      const exampleValue =
        options?.examples?.[0]?.[variableIndex] || variableContent;

      elements.push(
        <span key={`var-${variableIndex}`} style={variableStyle}>
          {exampleValue}
        </span>
      );
      variableIndex++;
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle bold text (*text*)
    if (fullMatch.startsWith('*') && fullMatch.endsWith('*')) {
      const content = fullMatch.slice(1, -1);
      elements.push(
        <strong key={`bold-${match.index}`}>
          {parseBodyText(content, options)}
        </strong>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle italic text (_text_)
    if (fullMatch.startsWith('_') && fullMatch.endsWith('_')) {
      const content = fullMatch.slice(1, -1);
      elements.push(
        <em key={`italic-${match.index}`}>{parseBodyText(content, options)}</em>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    // Handle strikethrough text (~text~)
    if (fullMatch.startsWith('~') && fullMatch.endsWith('~')) {
      const content = fullMatch.slice(1, -1);
      elements.push(
        <s key={`strike-${match.index}`}>{parseBodyText(content, options)}</s>
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    lastIndex = regex.lastIndex;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    elements.push(text.slice(lastIndex));
  }

  return elements;
};
