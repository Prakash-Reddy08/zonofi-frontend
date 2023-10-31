import { render } from '@testing-library/react';

import { AddAuthChannelForm } from './add-auth-channel-form';

describe('AddAuthChannelForm', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<AddAuthChannelForm />);
    expect(baseElement).toBeTruthy();
  });
});
