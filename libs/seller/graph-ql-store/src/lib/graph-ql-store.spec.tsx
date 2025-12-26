import { render } from '@testing-library/react';

import GraphQlStore from './graph-ql-store';

describe('GraphQlStore', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GraphQlStore />);
    expect(baseElement).toBeTruthy();
  });
});
