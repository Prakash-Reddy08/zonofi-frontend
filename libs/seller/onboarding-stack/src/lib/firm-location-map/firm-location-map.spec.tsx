import { render } from '@testing-library/react';

import FirmLocationMap from './firm-location-map';

describe('FirmLocationMap', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<FirmLocationMap />);
    expect(baseElement).toBeTruthy();
  });
});
