import { render } from '@testing-library/react';

import LocationDetailItem from './location-detail-item';

describe('LocationDetailItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LocationDetailItem />);
    expect(baseElement).toBeTruthy();
  });
});
