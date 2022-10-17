import { render } from '@testing-library/react';

import FieldCollectionDaybookStack from './field-collection-daybook-stack';

describe('FieldCollectionDaybookStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionDaybookStack />);
    expect(baseElement).toBeTruthy();
  });
});
