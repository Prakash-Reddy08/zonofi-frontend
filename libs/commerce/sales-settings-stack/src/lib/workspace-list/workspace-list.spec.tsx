import { render } from '@testing-library/react';

import WorkspaceList from './workspace-list';

describe('WorkspaceList', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<WorkspaceList />);
    expect(baseElement).toBeTruthy();
  });
});
