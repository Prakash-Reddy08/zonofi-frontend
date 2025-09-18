# Using Simulator Store in CS App

## Installation

The simulator-store is already available as `@zonofi/simulator-store` in your workspace.

## Setup in CS App

### 1. Provider Setup with Redux Persist

```typescript
// In your main App component or provider
import { Provider } from 'react-redux';
import { store, PersistGate } from '@zonofi/simulator-store';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>}>
        {/* Your app components */}
      </PersistGate>
    </Provider>
  );
}
```

### Alternative Setup (without PersistGate if you don't need state persistence)

```typescript
import { Provider } from 'react-redux';
import { store } from '@zonofi/simulator-store';

function App() {
  return <Provider store={store}>{/* Your app components */}</Provider>;
}
```

### 2. Using Authentication

```typescript
import { useAppSelector } from '@zonofi/simulator-store';
import { getUser, getIsAuthenticated, userApi } from '@zonofi/simulator-store';

function AuthComponent() {
  const user = useAppSelector(getUser);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const [sendOTP] = userApi.useSendOTPMutation();
  const [verifyOTP] = userApi.useVerifyOTPMutation();

  const handleSendOTP = async (mobile: string) => {
    try {
      await sendOTP({
        mobile,
        appName: 'CS_APP',
        devicePlatform: 'WEB',
      }).unwrap();
    } catch (error) {
      console.error('OTP send failed:', error);
    }
  };

  const handleVerifyOTP = async (mobile: string, otp: string) => {
    try {
      const user = await verifyOTP({
        mobile,
        otp,
        appName: 'CS_APP',
        devicePlatform: 'WEB',
      }).unwrap();
      // User is now authenticated
    } catch (error) {
      console.error('OTP verification failed:', error);
    }
  };

  return (
    <div>
      {isAuthenticated ? (
        <p>Welcome, {user.firstName}!</p>
      ) : (
        <div>{/* Your login form */}</div>
      )}
    </div>
  );
}
```

### 3. Available Selectors

```typescript
import {
  getUser,
  getIsAuthenticated,
  getToken,
  getRefreshToken,
  getWorkspaceId,
} from '@zonofi/simulator-store';
```

### 4. Available API Endpoints

```typescript
import { userApi } from '@zonofi/simulator-store';

// Available mutations:
const [sendOTP] = userApi.useSendOTPMutation();
const [resendOTP] = userApi.useResendOTPMutation();
const [verifyOTP] = userApi.useVerifyOTPMutation();
```

## Key Features

- ✅ **Redux Persist**: Automatic state persistence across app restarts
- ✅ **Automatic token refresh** on API calls
- ✅ **Complete authentication flow** with OTP
- ✅ **TypeScript support** with full type safety
- ✅ **RTK Query** for API caching and data fetching
- ✅ **Cross-platform storage**: Works on web (localforage) and mobile (AsyncStorage)
- ✅ **Logout reset functionality**: Clears persisted state on logout
- ✅ **Development debugging**: Redux Flipper integration
- ✅ **Version checking middleware**: Built-in version management
- ✅ **Modular architecture** based on seller/rtk-store

## Additional Exports

```typescript
import {
  store,
  persistor,
  PersistGate,
  localAppStorage,
} from '@zonofi/simulator-store';

// For manual persistence control
persistor.purge(); // Clear all persisted state
persistor.flush(); // Force persist current state
```
