import './app.scss';
import { store } from '@zonofi/seller-rtk-store';
import { Provider as ReduxProvider } from 'react-redux';
import './fonts.css';
import { AppNavigator } from './app-navigator/app-navigator';

export default function App() {
  return (
    <ReduxProvider store={store}>
      <AppNavigator />
    </ReduxProvider>
  );
}
