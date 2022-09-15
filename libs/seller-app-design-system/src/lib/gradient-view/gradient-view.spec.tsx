import { render } from '@testing-library/react';

import GradientView from './gradient-view';

describe('GradientView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<GradientView />);
    expect(baseElement).toBeTruthy();
  });
});
