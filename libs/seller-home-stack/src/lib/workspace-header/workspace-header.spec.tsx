import { render } from '@testing-library/react';

import WorkspaceHeader from './workspace-header';

describe('WorkspaceHeader', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WorkspaceHeader />);
    expect(baseElement).toBeTruthy();
  });
});
