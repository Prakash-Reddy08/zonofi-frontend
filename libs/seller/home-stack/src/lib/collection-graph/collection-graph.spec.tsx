import { render } from '@testing-library/react';

import CollectionGraph from './collection-graph';

describe('CollectionGraph', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CollectionGraph />);
    expect(baseElement).toBeTruthy();
  });
});
