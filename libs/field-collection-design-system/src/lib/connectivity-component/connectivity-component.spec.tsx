import { render } from '@testing-library/react';

import ConnectivityComponent from './connectivity-component';

describe('ConnectivityComponent', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ConnectivityComponent />);
    expect(baseElement).toBeTruthy();
  });
});
