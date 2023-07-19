import { render } from '@testing-library/react';

import ReturnDetailsHeader from './return-details-header';

describe('ReturnDetailsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnDetailsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
