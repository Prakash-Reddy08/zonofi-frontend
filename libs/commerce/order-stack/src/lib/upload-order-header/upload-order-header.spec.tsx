import { render } from '@testing-library/react';

import UploadOrderHeader from './upload-order-header';

describe('UploadOrderHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UploadOrderHeader />);
    expect(baseElement).toBeTruthy();
  });
});
