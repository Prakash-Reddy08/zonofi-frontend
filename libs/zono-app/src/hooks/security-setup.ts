import { getConfigValue } from '@zonofi/common';
import { useEffect, useState } from 'react';
import { useFreeRasp } from 'freerasp-react-native';
import { Alert } from 'react-native';
import RNExitApp from 'react-native-exit-app';

const fridaIndicator = 'frida-server';

export const useAppSecuritySetup = () => {
  const [riskDetected, setRiskDetected] = useState(false);
  const [risk, setRisk] = useState('');

  // app configuration
  const config = {
    androidConfig: {
      packageName: getConfigValue('PACKAGE_NAME'),
      certificateHashes: [''],
    },
    iosConfig: {
      appBundleId: getConfigValue('BUNDLE_ID'),
      appTeamId: getConfigValue('APPLE_TEAM_ID'),
    },
    watcherMail: 'your_email_address@example.com',
    isProd: !__DEV__,
  };

  // reactions for detected threats
  const actions = {
    // Android & iOS
    privilegedAccess: () => {
      setRiskDetected(true);
      setRisk('privilegedAccess');
    },
    // Android & iOS
    debug: () => {
      setRiskDetected(true);
      setRisk('debug');
    },
    // Android & iOS
    simulator: () => {
      setRiskDetected(true);
      setRisk('simulator');
    },
    // Android & iOS
    hooks: () => {
      setRiskDetected(true);
      setRisk('hooks');
    },
  };

  useFreeRasp(config, actions);

  useEffect(() => {
    if (!__DEV__) {
      if (
        riskDetected ||
        (global.Buffer && global.Buffer.from(fridaIndicator))
      ) {
        Alert.alert('ALERT', `Something went wrong!`, [
          { text: 'Exit', onPress: () => RNExitApp.exitApp() },
        ]);
      }
    }
  }, [riskDetected, risk]);
};
