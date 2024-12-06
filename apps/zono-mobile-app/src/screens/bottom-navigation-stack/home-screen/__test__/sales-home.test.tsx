import { render } from '@testing-library/react-native';
import { SalesHome } from '../sales-home';
import {
  SalesMetricsCard,
  SalesLeaderBoard,
  AllCustomersChartCard,
  CustomersByOrderValueCard,
} from '@zonofi/zono-app';

jest.mock('@zonofi/zono-app', () => ({
  SalesMetricsCard: jest.fn(() => <div>SalesMetricsCard</div>),
  SalesLeaderBoard: jest.fn(() => <div>SalesLeaderBoard</div>),
  AllCustomersChartCard: jest.fn(() => <div>AllCustomersChartCard</div>),
  CustomersByOrderValueCard: jest.fn(() => (
    <div>CustomersByOrderValueCard</div>
  )),
}));

describe('SalesHome Component', () => {
  const mockProps = {
    dateRange: {
      startDate: '2024-12-01',
      endDate: '2024-12-05',
    },
    isRefetch: false,
    openClockInModal: jest.fn(),
  };

  it('renders correctly and passes props to child components', () => {
    const { getByText } = render(<SalesHome {...mockProps} />);

    // Check if the components are rendered
    // expect(getByText('SalesMetricsCard')).toBeTruthy();
    // expect(getByText('SalesLeaderBoard')).toBeTruthy();
    // expect(getByText('AllCustomersChartCard')).toBeTruthy();
    // expect(getByText('CustomersByOrderValueCard')).toBeTruthy();

    // Check if the correct props were passed down to the components (e.g., openClockInModal)
    expect(SalesMetricsCard).toHaveBeenCalledWith(
      expect.objectContaining({
        ...mockProps,
        showClockinModal: mockProps.openClockInModal,
      }),
      {}
    );
    expect(SalesLeaderBoard).toHaveBeenCalledWith(mockProps, {});
    expect(AllCustomersChartCard).toHaveBeenCalledWith(mockProps, {});
    expect(CustomersByOrderValueCard).toHaveBeenCalledWith(
      { ...mockProps, chartType: 'top' },
      {}
    );
    expect(CustomersByOrderValueCard).toHaveBeenCalledWith(
      { ...mockProps, chartType: 'bottom' },
      {}
    );
  });

  it('calls openClockInModal when SalesMetricsCard is rendered', () => {
    render(<SalesHome {...mockProps} />);

    // Check that openClockInModal function is passed down to SalesMetricsCard and can be triggered
    expect(mockProps.openClockInModal).not.toHaveBeenCalled();
    SalesMetricsCard.mock.calls[0][0].showClockinModal();
    expect(mockProps.openClockInModal).toHaveBeenCalledTimes(1);
  });
  
  it('matches the snapshot', () => {
    // Render the component
    const { toJSON } = render(<SalesHome {...mockProps} />);

    // Compare the rendered output to a saved snapshot
    expect(toJSON()).toMatchSnapshot();
  });
});
