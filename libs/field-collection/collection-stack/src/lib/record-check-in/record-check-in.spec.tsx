import { render } from '@testing-library/react';

import RecordCheckIn from './record-check-in';

describe('RecordCheckIn', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RecordCheckIn />);
    expect(baseElement).toBeTruthy();
  });
});
