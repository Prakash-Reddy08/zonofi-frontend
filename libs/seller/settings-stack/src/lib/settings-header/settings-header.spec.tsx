import { render } from '@testing-library/react';

import SettingsHeader from './settings-header';

describe('SettingsHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SettingsHeader />);
    expect(baseElement).toBeTruthy();
  });
});
