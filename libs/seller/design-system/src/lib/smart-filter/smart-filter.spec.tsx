import { render } from '@testing-library/react';

import SmartFilter from './smart-filter';


describe('SmartFilter', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SmartFilter />);
    expect(baseElement).toBeTruthy();
  });
});
