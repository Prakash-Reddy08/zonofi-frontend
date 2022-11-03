import { render } from '@testing-library/react';

import ChequebookListItem from './chequebook-list-item';

describe('ChequebookListItem', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ChequebookListItem />);
    expect(baseElement).toBeTruthy();
  });
});
