import { render } from '@testing-library/react';

import SchemesList from './schemes-list';

describe('SchemesList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SchemesList />);
    expect(baseElement).toBeTruthy();
  });
});
