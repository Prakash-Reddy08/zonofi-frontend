import { render } from '@testing-library/react';

import EkycBottomModal from './ekyc-bottom-modal';

describe('EkycBottomModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<EkycBottomModal />);
    expect(baseElement).toBeTruthy();
  });
});
