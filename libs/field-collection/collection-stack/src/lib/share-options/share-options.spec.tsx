import { render } from '@testing-library/react';

import ShareOptions from './share-options';

describe('ShareOptions', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ShareOptions />);
    expect(baseElement).toBeTruthy();
  });
});
