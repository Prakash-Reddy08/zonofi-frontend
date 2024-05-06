import { ACTUAL_WIDTH } from '../constants';

export const getSliderSelectedWidth = (
  safeMargins: number,
  numberOfItems: number
) => {
  const sections = numberOfItems - 1;
  const WIDTH = ACTUAL_WIDTH - safeMargins;
  const BUTTON_WIDTH = WIDTH / numberOfItems;
  const selected_section_width = WIDTH / sections - BUTTON_WIDTH / sections;
  return {
    selectedWidth: selected_section_width,
    sections: sections,
    width: WIDTH,
    buttonWidth: BUTTON_WIDTH,
  };
};
