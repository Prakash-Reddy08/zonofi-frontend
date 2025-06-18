import { render } from '@testing-library/react';

import CommerceBeatPlansStack from './commerce-beat-plans-stack';

describe('CommerceBeatPlansStack', () => {
  it('should render successfullys', () => {
    const { baseElement } = render(<CommerceBeatPlansStack />);
    expect(baseElement).toBeTruthy();
  });
});
