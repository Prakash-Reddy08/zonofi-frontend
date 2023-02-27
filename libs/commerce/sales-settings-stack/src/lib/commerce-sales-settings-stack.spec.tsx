import { render } from '@testing-library/react';

import CommerceSalesSettingsStack from './commerce-sales-settings-stack';

describe('CommerceSalesSettingsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CommerceSalesSettingsStack />);
    expect(baseElement).toBeTruthy();
  });
});
