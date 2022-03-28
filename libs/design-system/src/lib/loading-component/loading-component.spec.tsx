import { render } from '@testing-library/react';

import LoadingComponent from './loading-component';

describe('LoadingComponent', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LoadingComponent />);
    expect(baseElement).toBeTruthy();
  });
});
