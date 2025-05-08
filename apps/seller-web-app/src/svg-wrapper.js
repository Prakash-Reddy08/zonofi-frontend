// This file helps with SVG imports in the codebase

// For imports like: import SvgIcon from './path/to/icon.svg'
export function wrapSvg(url) {
  return url;
}

// For imports like: import { ReactComponent as SvgIcon } from './path/to/icon.svg'
export function wrapSvgComponent(Component) {
  return Component;
} 