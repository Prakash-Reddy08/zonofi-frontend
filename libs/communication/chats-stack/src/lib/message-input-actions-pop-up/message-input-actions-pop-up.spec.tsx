import { render } from '@testing-library/react';

import MessageInputActionsPopUp from './message-input-actions-pop-up';

describe('MessageInputActionsPopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<MessageInputActionsPopUp />);
    expect(baseElement).toBeTruthy();
  });
});
