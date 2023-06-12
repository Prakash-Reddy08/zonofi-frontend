import { render } from '@testing-library/react';

import CustomAccordianList from './custom-accordian-list';

describe('CustomAccordianList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CustomAccordianList />);
    expect(baseElement).toBeTruthy();
  });
});
