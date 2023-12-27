import { render } from '@testing-library/react';

import SkipModal from './skip-modal';

describe('SkipModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SkipModal />);
    expect(baseElement).toBeTruthy();
  });
});
