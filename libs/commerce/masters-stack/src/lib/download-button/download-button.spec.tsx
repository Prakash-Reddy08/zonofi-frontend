import { render } from '@testing-library/react';

import DownloadButton from './download-button';

describe('DownloadButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<DownloadButton />);
    expect(baseElement).toBeTruthy();
  });
});
