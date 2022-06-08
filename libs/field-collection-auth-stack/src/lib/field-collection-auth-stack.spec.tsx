import { render } from '@testing-library/react';

import FieldCollectionAuthStack from './field-collection-auth-stack';

describe('FieldCollectionAuthStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionAuthStack />);
    expect(baseElement).toBeTruthy();
  });
});
