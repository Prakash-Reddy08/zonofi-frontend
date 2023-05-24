import { render } from '@testing-library/react';

import ThemeContext from './ThemeContext';

describe('Contexts', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<Contexts />);
    expect(baseElement).toBeTruthy();
  });
});
