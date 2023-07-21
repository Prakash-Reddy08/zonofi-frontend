import { render } from '@testing-library/react';

import TextWithOffer from './text-with-offer';

describe('TextWithOffer', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<TextWithOffer />);
    expect(baseElement).toBeTruthy();
  });
});
