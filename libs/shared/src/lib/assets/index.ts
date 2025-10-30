import { SHARED_SVGS_COMPONENTS } from './shared-svgs.components';
import {
  SHARED_GIFS,
  SHARED_LOTTIES,
  SHARED_PNGS,
  SHARED_URL_SVGS,
} from './shared-svg.urls';

export const SHARED_SVGS = {
  ...SHARED_URL_SVGS,
  ...SHARED_SVGS_COMPONENTS,
};
export { SHARED_GIFS, SHARED_LOTTIES, SHARED_PNGS };
export * from './svgs/sidebar-icons/sidebar-svgs.components';
