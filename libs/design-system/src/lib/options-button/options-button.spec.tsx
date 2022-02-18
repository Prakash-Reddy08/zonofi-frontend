import { render } from '@testing-library/react';

import OptionsButton from './options-button';

describe('OptionsButton', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<OptionsButton />);
    expect(baseElement).toBeTruthy();
  });
});
