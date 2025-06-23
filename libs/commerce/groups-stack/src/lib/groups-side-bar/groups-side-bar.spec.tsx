import { render } from '@testing-library/react';

import { GroupsSideBar } from './groups-side-bar';

describe('GroupsSideBar', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GroupsSideBar />);
    expect(baseElement).toBeTruthy();
  });
});
