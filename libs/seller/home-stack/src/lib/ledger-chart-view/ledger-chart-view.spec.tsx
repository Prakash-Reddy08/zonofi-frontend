import { render } from '@testing-library/react';

import LedgerChartView from './ledger-chart-view';

describe('LedgerChartView', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<LedgerChartView />);
    expect(baseElement).toBeTruthy();
  });
});
