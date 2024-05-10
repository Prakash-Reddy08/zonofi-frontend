import { render } from '@testing-library/react';

import UploadReturnHeader from './upload-return-header';

describe('UploadReturnHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UploadReturnHeader />);
    expect(baseElement).toBeTruthy();
  });
});
