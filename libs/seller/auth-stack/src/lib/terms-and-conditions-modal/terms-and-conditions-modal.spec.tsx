import { render } from '@testing-library/react';

import TermsAndConditionsModal from './terms-and-conditions-modal';

describe('TermsAndConditionsModal', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TermsAndConditionsModal />);
    expect(baseElement).toBeTruthy();
  });
});
