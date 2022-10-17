import { render } from '@testing-library/react';

import CollectionItemDetails from './collection-item-details';

describe('CollectionItemDetails', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CollectionItemDetails />);
    expect(baseElement).toBeTruthy();
  });
});
