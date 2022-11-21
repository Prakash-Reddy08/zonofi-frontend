import { render } from '@testing-library/react';

import WorkspaceSuccessInfo from './workspace-success-info';

describe('WorkspaceSuccessInfo', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WorkspaceSuccessInfo />);
    expect(baseElement).toBeTruthy();
  });
});
