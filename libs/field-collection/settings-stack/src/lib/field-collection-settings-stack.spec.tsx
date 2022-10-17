import { render } from '@testing-library/react';

import FieldCollectionSettingsStack from './field-collection-settings-stack';

describe('FieldCollectionSettingsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FieldCollectionSettingsStack />);
    expect(baseElement).toBeTruthy();
  });
});
