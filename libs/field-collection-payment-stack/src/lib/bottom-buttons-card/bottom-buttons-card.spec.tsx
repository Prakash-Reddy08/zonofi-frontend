import { render } from '@testing-library/react';

import BottomButtonsCard from './bottom-buttons-card';

describe('BottomButtonsCard', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<BottomButtonsCard />);
    expect(baseElement).toBeTruthy();
  });
});
