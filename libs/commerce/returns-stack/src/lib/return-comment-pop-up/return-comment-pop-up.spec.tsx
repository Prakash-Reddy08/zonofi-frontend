import { render } from '@testing-library/react';

import ReturnCommentPopUp from './return-comment-pop-up';

describe('ReturnCommentPopUp', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReturnCommentPopUp />);
    expect(baseElement).toBeTruthy();
  });
});
