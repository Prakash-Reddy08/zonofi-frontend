import _ from 'lodash';
import React, { useContext, useState } from 'react';
import {
  Text,
  View,
  StyleSheet,
  Linking,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Switch } from 'react-native-paper';
import { useNavigate } from 'react-router-dom';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import {
  APP_IDS,
  useSubscribeAppMutation,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
interface AppItemProps {
  setAppSubscription: () => void;
  appSubscription: boolean;
  appName: string;
  appDiscription: string;
  isEnterField: boolean;
  appId: APP_IDS;
}

export const AppItem: React.FC<AppItemProps> = ({
  setAppSubscription,
  appSubscription,
  appName,
  appDiscription,
  isEnterField,
  appId,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [apiKey, setApiKey] = useState('');
  const [subscribeApp, subscribeAppRes] = useSubscribeAppMutation();
  const navigate = useNavigate();
  console.log('appName', appName);

  React.useEffect(() => {
    if (subscribeAppRes?.data && subscribeAppRes?.isSuccess) {
      setAppSubscription();
    }
  }, [subscribeAppRes]);

  return (
    <View
      style={[
        styles.container,
        {
          borderBottomColor: theme.enableEdit ? theme.input.border : '#DFE0E0',
        },
      ]}
    >
      <View style={[styles.row, { width: '25%' }]}>
        <Switch
          value={appSubscription}
          onValueChange={() => {
            subscribeApp({ workspaceId, appId });
          }}
          style={[
            styles.switch,
            {
              backgroundColor: appSubscription ? theme.secondary : '#808285',
            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: theme.secondary }}
          thumbColor={theme.enableEdit ? '#ededed' : '#fff'}
        />
        <Text
          style={[
            styles.notificationType,
            {
              color: theme.enableEdit ? '#ededed' : theme.text.primary,
              fontFamily: appSubscription ? 'Fira Sans, Bold' : '',
            },
          ]}
        >
          {appName}
        </Text>
      </View>
      <View style={styles.container2}>
        <Text
          style={[
            styles.text,
            { color: theme.enableEdit ? theme.input.label : '#808285' },
          ]}
        >
          {appDiscription}
        </Text>
        {isEnterField && (
          <View style={styles.textContainerStyles}>
            <TextInput
              multiline={true}
              numberOfLines={4}
              onChangeText={(text) => setApiKey(text)}
              style={[
                styles.textInputStyle,
                { color: theme.text.primary, borderColor: theme.input.border },
              ]}
              value={apiKey}
              placeholder="Enter API Key"
              placeholderTextColor={theme.input.placeHolder}
            />
          </View>
        )}
        {appName === 'Orders' || appName === 'Returns' ? (
          <TouchableOpacity
            onPress={() => navigate(ALL_ROUTES.NOTIFICATIONS.path)}
            style={{ alignSelf: 'flex-start' }}
          >
            <Text
              style={[
                {
                  color: theme.table.underline,
                  fontFamily: theme.fontConfig.semiBold.fontFamily,
                  fontSize: 14,
                },
              ]}
            >
              Configure
            </Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 72.8,
    borderRadius: 2,
    borderBottomColor: '#DFE0E0',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  switch: { height: 24, borderRadius: 14 },
  text: {
    color: '#9295A5',
    fontSize: 14,
    textAlign: 'left',
    width: '75%',
  },
  notificationType: {
    fontSize: 16,
    fontFamily: 'Fira Sans, Regular',
    color: '#FFFFFF',
    width: 100,
    marginLeft: 10,
    minWidth: 128,
  },
  container2: {
    justifyContent: 'space-around',
    alignSelf: 'flex-start',
    width: '75%',
    height: '100%',
    flexDirection: 'column',
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkBox: {
    height: 16,
    width: 16,
    marginRight: 8,
  },
  textContainerStyles: {
    width: '75%',
  },
  textInputStyle: {
    width: '100%',
    height: 89,
    borderRadius: 5,
    fontSize: 16,
    borderStyle: 'solid',
    borderWidth: 1,
  },
});
