import { render } from '@testing-library/react';

import RecordCheckInDialog from './record-check-in-dialog';

describe('RecordCheckInDialog', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<RecordCheckInDialog />);
    expect(baseElement).toBeTruthy();
  });
});
