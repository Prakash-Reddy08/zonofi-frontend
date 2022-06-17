import { render } from '@testing-library/react';

import FieldCollectionHomeStack from './field-collection-home-stack';

describe('FieldCollectionHomeStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionHomeStack />);
    expect(baseElement).toBeTruthy();
  });
});
