import { render } from '@testing-library/react';

import ToastComponent from './toast-component';

describe('ToastComponent', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ToastComponent />);
    expect(baseElement).toBeTruthy();
  });
});
