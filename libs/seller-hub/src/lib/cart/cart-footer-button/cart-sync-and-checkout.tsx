/* eslint-disable @typescript-eslint/no-explicit-any */
import { CircularProgress } from '@mui/material';
import { useNetworkContext } from '../../network';
import './cart-sync-and-checkout.scss';

interface CartSyncAndCheckoutProps {
  isSynced: boolean;
  addItemToActiveOrderAPIResponse: any;
  cartCheckoutAPIResponse: any;
  onClickSync: () => void;
  onClickCheckout: () => void;
}

export const CartSyncAndCheckout: React.FC<CartSyncAndCheckoutProps> = ({
  isSynced,
  addItemToActiveOrderAPIResponse,
  cartCheckoutAPIResponse,
  onClickSync,
  onClickCheckout,
}) => {
  const { networkStatus } = useNetworkContext();
  return isSynced ? (
    <div className="offline-cart-button-section">
      <div className="offline-cart-button-section-checkout">
        <button
          className={`offline-cart-button-section-checkout-button ${
            !networkStatus ? 'disabled' : ''
          } font-bold`}
          onClick={onClickCheckout}
          disabled={!networkStatus}
        >
          {cartCheckoutAPIResponse?.isLoading ? (
            <CircularProgress size={20} style={{ color: '#fff' }} />
          ) : (
            <>Checkout</>
          )}
        </button>
      </div>
    </div>
  ) : (
    <div className="offline-cart-button-section">
      <div className="offline-cart-button-section-warning">
        <span className="font-semibold">
          Amount are only a cart estimate. Connect to the internet and click
          ‘Sync’ to fetch the actual details and values.
        </span>
      </div>
      <div
        className="offline-cart-button-section-sync"
        aria-disabled={addItemToActiveOrderAPIResponse?.isLoading}
      >
        <button
          className={`offline-cart-button-section-sync-button ${!networkStatus ? 'disabled' : ''} font-bold`}
          onClick={onClickSync}
          disabled={!networkStatus}
        >
          {addItemToActiveOrderAPIResponse?.isLoading ? (
            <CircularProgress size={20} style={{ color: '#fff' }} />
          ) : (
            <>Sync Cart</>
          )}
        </button>
      </div>
    </div>
  );
};
