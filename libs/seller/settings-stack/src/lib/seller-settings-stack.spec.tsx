import { render } from '@testing-library/react';

import SellerSettingsStack from './seller-settings-stack';

describe('SellerSettingsStack', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerSettingsStack />);
    expect(baseElement).toBeTruthy();
  });
});
