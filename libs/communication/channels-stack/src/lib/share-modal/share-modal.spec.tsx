import { render } from '@testing-library/react';

import ShareModal from './share-modal';

describe('ShareModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ShareModal />);
    expect(baseElement).toBeTruthy();
  });
});
