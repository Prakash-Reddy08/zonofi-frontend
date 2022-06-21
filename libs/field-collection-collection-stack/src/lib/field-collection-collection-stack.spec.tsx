import { render } from '@testing-library/react';

import FieldCollectionCollectionStack from './field-collection-collection-stack';

describe('FieldCollectionCollectionStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionCollectionStack />);
    expect(baseElement).toBeTruthy();
  });
});
