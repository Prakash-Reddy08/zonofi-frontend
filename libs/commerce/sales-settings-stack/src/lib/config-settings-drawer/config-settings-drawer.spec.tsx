import { render } from '@testing-library/react';

import ConfigSettingsDrawer from './config-settings-drawer';

describe('ConfigSettingsDrawer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ConfigSettingsDrawer />);
    expect(baseElement).toBeTruthy();
  });
});
