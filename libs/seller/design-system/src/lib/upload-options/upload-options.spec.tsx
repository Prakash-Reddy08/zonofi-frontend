import { render } from '@testing-library/react';

import UploadOption from './upload-options';

describe('UploadOption', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<UploadOption />);
    expect(baseElement).toBeTruthy();
  });
});
