import './app.scss';
import './fonts.css';
import { Provider } from 'react-redux';
import { AppNavigator } from '../navigation';
import { persistor, store } from '@zonofi/zono-money-store';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { LoadingScreen } from '@zonofi/seller-hub';

export function App() {
  let deferredPrompt: any;

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();

    // Store the event so it can be triggered later
    deferredPrompt = e;

    // Auto-trigger the prompt immediately
    showInstallPrompt();
  });

  async function showInstallPrompt() {
    if (deferredPrompt) {
      // Show the prompt
      deferredPrompt.prompt();

      // Wait for the user to respond to the prompt
      const { outcome } = await deferredPrompt.userChoice;

      console.log(`User response to the install prompt: ${outcome}`);

      // Clear the stored prompt
      deferredPrompt = null;
    }
  }

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingScreen />} persistor={persistor}>
        <BrowserRouter basename="/seller">
          <AppNavigator />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}

export default App;
