import { getConfigValue, isAndroid, isIos } from '@zonofi/common';
import SpInAppUpdates, {
  IAUInstallStatus,
  IAUUpdateKind,
  StartUpdateOptions,
  StatusUpdateEvent,
} from 'sp-react-native-in-app-updates';
import { Linking, AppState } from 'react-native';
import { useEffect } from 'react';

let updateInProgress = false;
let lastUpdateCheck = 0;
let lastFailedUpdate = 0;
let consecutiveFailures = 0;
const UPDATE_CHECK_COOLDOWN = 5 * 60 * 1000; // 5 minutes cooldown
const FAILED_UPDATE_COOLDOWN = 30 * 60 * 1000; // 30 minutes cooldown after failure
const MAX_CONSECUTIVE_FAILURES = 3;

// Utility function for delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Check if Play Store services are available
const checkPlayStoreAvailability = async (): Promise<boolean> => {
  if (!isAndroid()) {
    return false;
  }

  try {
    const inAppUpdates = new SpInAppUpdates(false);
    const result = await Promise.race([
      inAppUpdates.checkNeedsUpdate(),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Availability check timeout')), 5000)
      ),
    ]);
    return true;
  } catch (err: any) {
    console.log('Play Store services not available:', err?.message || err);
    return false;
  }
};

// Main function to check for updates with comprehensive error handling
const checkForUpdate = async (retryCount = 0): Promise<boolean> => {
  const maxRetries = 3;
  const now = Date.now();

  // Early returns for various conditions
  if (updateInProgress) {
    console.log('Update already in progress, skipping.');
    return false;
  }

  if (!isAndroid()) {
    console.log('Not an Android device, skipping in-app update check.');
    return false;
  }

  // Implement cooldown to prevent too frequent checks
  if (now - lastUpdateCheck < UPDATE_CHECK_COOLDOWN) {
    console.log('Update check cooldown active, skipping.');
    return false;
  }

  // Extended cooldown after failures to prevent infinite prompts
  if (
    consecutiveFailures >= MAX_CONSECUTIVE_FAILURES &&
    now - lastFailedUpdate < FAILED_UPDATE_COOLDOWN
  ) {
    console.log(
      `Update check blocked due to ${consecutiveFailures} consecutive failures. Cooldown: ${Math.round((FAILED_UPDATE_COOLDOWN - (now - lastFailedUpdate)) / 60000)} minutes remaining`
    );
    return false;
  }

  // Check Play Store availability first
  const isPlayStoreAvailable = await checkPlayStoreAvailability();
  if (!isPlayStoreAvailable) {
    console.log('Skipping update check - Play Store services unavailable');
    return false;
  }

  updateInProgress = true;
  lastUpdateCheck = now;
  const inAppUpdates = new SpInAppUpdates(false);
  let statusListener: ((status: StatusUpdateEvent) => void) | null = null;

  try {
    console.log(
      `Checking for app updates (attempt ${retryCount + 1}/${maxRetries + 1})...`
    );

    // Add timeout to prevent hanging
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(
        () => reject(new Error('Update check timeout after 15 seconds')),
        15000
      )
    );

    const result = await Promise.race([
      inAppUpdates.checkNeedsUpdate(),
      timeoutPromise,
    ]);

    console.log('checkNeedsUpdate result:', result);

    if (result?.shouldUpdate) {
      console.log('Update available, starting update process...');

      const updateOptions: StartUpdateOptions = {
        updateType: IAUUpdateKind.IMMEDIATE,
      };

      // Set up status listener with proper cleanup
      statusListener = (status: StatusUpdateEvent) => {
        console.log('In-app update status:', status);

        switch (status.status) {
          case IAUInstallStatus.DOWNLOADED:
            console.log('Update downloaded, installing...');
            consecutiveFailures = 0; // Reset on success
            try {
              inAppUpdates.installUpdate();
            } catch (installErr) {
              console.error('Error installing update:', installErr);
            }
            break;
          case IAUInstallStatus.FAILED:
            console.error('Update installation failed');
            consecutiveFailures++;
            lastFailedUpdate = Date.now();
            break;
          case IAUInstallStatus.CANCELED:
            console.log('Update canceled by user');
            // Don't count user cancellation as a failure
            // but set a moderate cooldown
            lastFailedUpdate = Date.now();
            break;
          case IAUInstallStatus.PENDING:
            console.log('Update installation pending...');
            break;
          default:
            console.log('Update status:', status.status);
        }
      };

      inAppUpdates.addStatusUpdateListener(statusListener);

      // Start the update with timeout
      const updatePromise = inAppUpdates.startUpdate(updateOptions);
      const updateTimeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(
          () => reject(new Error('Update start timeout after 30 seconds')),
          30000
        )
      );

      await Promise.race([updatePromise, updateTimeoutPromise]);

      console.log('Update process initiated successfully');
      consecutiveFailures = 0; // Reset on successful start
      return true;
    } else {
      console.log('No update available');
      consecutiveFailures = 0; // Reset when no update needed
      return false;
    }
  } catch (err: any) {
    const errorMessage = err?.message || 'Unknown error';
    console.error(
      `Error during update check (attempt ${retryCount + 1}):`,
      errorMessage
    );

    // Check for SendIntentException - this indicates update flow conflicts
    const isSendIntentException =
      errorMessage.includes('SendIntentException') ||
      errorMessage.includes('IntentSender');

    if (isSendIntentException) {
      console.log(
        '⚠️ SendIntentException detected - update flow conflict. Applying extended cooldown.'
      );
      consecutiveFailures++;
      lastFailedUpdate = Date.now();
      
      // Don't retry SendIntentException - it indicates a state conflict
      return false;
    }

    // Log specific error types for debugging
    if (
      errorMessage.includes('linkToDeath') ||
      errorMessage.includes('AppUpdateService') ||
      errorMessage.includes('PLAY_STORE_NOT_FOUND') ||
      errorMessage.includes('UPDATE_NOT_AVAILABLE')
    ) {
      console.log(
        'Play Store service connection issue detected:',
        errorMessage
      );
      consecutiveFailures++;
      lastFailedUpdate = Date.now();
    }

    // Retry logic for specific errors (but NOT SendIntentException)
    const shouldRetry =
      retryCount < maxRetries &&
      !isSendIntentException &&
      (errorMessage.includes('linkToDeath') ||
        errorMessage.includes('AppUpdateService') ||
        errorMessage.includes('timeout') ||
        errorMessage.includes('network') ||
        errorMessage.includes('connection'));

    if (shouldRetry) {
      updateInProgress = false;
      const delayMs = Math.pow(2, retryCount) * 1000 + Math.random() * 1000;
      console.log(`Retrying update check in ${Math.round(delayMs)}ms...`);

      await delay(delayMs);
      return checkForUpdate(retryCount + 1);
    }

    // Mark as failed if not retrying
    if (!shouldRetry) {
      consecutiveFailures++;
      lastFailedUpdate = Date.now();
    }

    return false;
  } finally {
    // Cleanup
    if (statusListener) {
      try {
        inAppUpdates.removeStatusUpdateListener(statusListener);
      } catch (cleanupErr) {
        console.warn('Error removing status listener:', cleanupErr);
      }
    }
    updateInProgress = false;
  }
};

// Helper function for manual Play Store redirect
const redirectToPlayStore = () => {
  try {
    const packageId = getConfigValue('BUNDLE_ID');
    const playStoreUrl = `market://details?id=${packageId}`;
    const webPlayStoreUrl = `https://play.google.com/store/apps/details?id=${packageId}`;

    console.log('Redirecting to Play Store for manual update...');

    Linking.openURL(playStoreUrl).catch(() => {
      Linking.openURL(webPlayStoreUrl);
    });
  } catch (err) {
    console.error('Error redirecting to Play Store:', err);
  }
};

// Function to check update status (useful for debugging)
const getUpdateStatus = () => {
  return {
    updateInProgress,
    lastUpdateCheck: new Date(lastUpdateCheck).toISOString(),
    timeSinceLastCheck: Date.now() - lastUpdateCheck,
    cooldownRemaining: Math.max(
      0,
      UPDATE_CHECK_COOLDOWN - (Date.now() - lastUpdateCheck)
    ),
    consecutiveFailures,
    lastFailedUpdate: lastFailedUpdate
      ? new Date(lastFailedUpdate).toISOString()
      : 'Never',
    failedUpdateCooldownRemaining: Math.max(
      0,
      FAILED_UPDATE_COOLDOWN - (Date.now() - lastFailedUpdate)
    ),
  };
};

// Function to force update check (bypasses cooldown)
const forceUpdateCheck = async () => {
  console.log('Forcing update check...');
  lastUpdateCheck = 0;
  return checkForUpdate();
};

// Function to reset update state (useful for testing)
const resetUpdateState = () => {
  updateInProgress = false;
  lastUpdateCheck = 0;
  lastFailedUpdate = 0;
  consecutiveFailures = 0;
  console.log('Update state reset');
};

// iOS update handling (redirects to App Store)
const checkForUpdateIOS = async () => {
  if (!isIos()) {
    console.log('Not an iOS device');
    return false;
  }

  try {
    const appStoreId = getConfigValue('BUNDLE_ID');
    const appStoreUrl = `https://apps.apple.com/app/id${appStoreId}`;

    console.log('Redirecting to App Store for iOS update...');

    await Linking.openURL(appStoreUrl);

    return true;
  } catch (err) {
    console.error('Error opening App Store:', err);
    return false;
  }
};

// Unified function that handles both platforms
const checkForUpdateUnified = async () => {
  if (isAndroid()) {
    const updateAvailable = await checkForUpdate();

    // If in-app update fails, offer manual update
    if (!updateAvailable) {
      console.log(
        'In-app update not available, consider manual Play Store update'
      );
    }

    return updateAvailable;
  }

  console.log('Unsupported platform for updates');
  return false;
};

// React hook for automatic update checking
export const useInAppUpdates = (options?: {
  enableAutoCheck?: boolean;
  checkOnMount?: boolean;
  checkOnForeground?: boolean;
}) => {
  const {
    enableAutoCheck = true,
    checkOnMount = true,
    checkOnForeground = false,
  } = options || {};

  useEffect(() => {
    if (!enableAutoCheck || !checkOnMount) {
      return;
    }

    // Delay initial check to avoid blocking app startup
    const timeoutId = setTimeout(async () => {
      try {
        console.log('Performing initial update check...');
        await checkForUpdateUnified();
      } catch (err) {
        console.error('Error in initial update check:', err);
      }
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, [enableAutoCheck, checkOnMount]);

  // Optional: Check for updates when app comes to foreground
  useEffect(() => {
    if (!enableAutoCheck || !checkOnForeground) {
      return;
    }

    let timeoutId: NodeJS.Timeout;

    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active') {
        if (timeoutId) {
          clearTimeout(timeoutId);
        }

        // Delay check to avoid immediate execution
        timeoutId = setTimeout(async () => {
          try {
            console.log('Performing foreground update check...');
            await checkForUpdateUnified();
          } catch (err) {
            console.error('Error in foreground update check:', err);
          }
        }, 3000);
      }
    };

    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    );

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      subscription?.remove();
    };
  }, [enableAutoCheck, checkOnForeground]);

  return {
    checkForUpdate: checkForUpdateUnified,
    forceUpdateCheck,
    resetUpdateState,
    getUpdateStatus,
  };
};

export default {
  checkForUpdate,
  checkForUpdateUnified,
  forceUpdateCheck,
  resetUpdateState,
  getUpdateStatus,
  redirectToPlayStore,
  checkForUpdateIOS,
  useInAppUpdates,
};