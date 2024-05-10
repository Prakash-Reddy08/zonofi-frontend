import { render } from '@testing-library/react';

import HeaddivisionsTags from './headdivisions-tags';

describe('HeaddivisionsTags', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<HeaddivisionsTags />);
    expect(baseElement).toBeTruthy();
  });
});
