import { render } from '@testing-library/react';

import SellerAppsWebView from './seller-apps-web-view';

describe('SellerAppsWebView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<SellerAppsWebView />);
    expect(baseElement).toBeTruthy();
  });
});
