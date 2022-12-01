import { render } from '@testing-library/react';

import ReactNativeDatePicker from './react-native-date-picker';

describe('ReactNativeDatePicker', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<ReactNativeDatePicker />);
    expect(baseElement).toBeTruthy();
  });
});
