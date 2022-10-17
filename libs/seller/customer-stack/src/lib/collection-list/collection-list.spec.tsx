import { render } from '@testing-library/react';

import CollectionList from './collection-list';

describe('CollectionList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CollectionList />);
    expect(baseElement).toBeTruthy();
  });
});
