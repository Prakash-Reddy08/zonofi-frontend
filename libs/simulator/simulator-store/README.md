# Simulator Store

A Redux Toolkit store for the CS App simulator, based on the seller/rtk-store architecture.

## Features

- **Redux Persist**: State persistence with cross-platform storage
- **Authentication**: Complete auth flow with OTP verification
- **API Integration**: RTK Query setup with automatic token refresh
- **TypeScript**: Fully typed Redux store
- **Modular**: Clean separation of concerns
- **Development Tools**: Redux Flipper debugging integration
- **Version Management**: Built-in version checking middleware

## Structure

```
src/lib/
├── api/          # RTK Query API configuration
├── auth/         # Authentication slice, selectors, and API
└── root/         # Store configuration, Redux Persist, and utilities
    ├── store.ts          # Main store with Redux Persist
    ├── appReducer.ts     # Combined reducers
    ├── local-storage.ts  # Cross-platform storage
    ├── PersistGate.tsx   # Persistence wrapper component
    └── types.ts          # TypeScript definitions
```

## Usage

```typescript
// Provider setup with persistence
import { Provider } from 'react-redux';
import { store, PersistGate } from '@zonofi/simulator-store';

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>}>
        {/* Your app */}
      </PersistGate>
    </Provider>
  );
}

// In components
import { useAppSelector } from '@zonofi/simulator-store';
import { getUser, getIsAuthenticated } from '@zonofi/simulator-store';

const user = useAppSelector(getUser);
const isAuthenticated = useAppSelector(getIsAuthenticated);
```

## API Endpoints

- `sendOTP`: Send OTP to mobile number
- `resendOTP`: Resend OTP
- `verifyOTP`: Verify OTP and authenticate user

## Store Structure

- `userAuth`: User authentication state
- `simulatorApi`: API cache and loading states

## Running unit tests

Run `nx test simulator-store` to execute the unit tests via [Jest](https://jestjs.io).
