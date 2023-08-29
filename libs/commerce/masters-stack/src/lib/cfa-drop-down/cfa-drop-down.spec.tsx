import { render } from '@testing-library/react';

import CfaDropDown from './cfa-drop-down';

describe('CfaDropDown', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<CfaDropDown />);
    expect(baseElement).toBeTruthy();
  });
});
