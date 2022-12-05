import { render } from '@testing-library/react';

import StartEkycInfo from './start-ekyc-info';

describe('StartEkycInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<StartEkycInfo />);
    expect(baseElement).toBeTruthy();
  });
});
