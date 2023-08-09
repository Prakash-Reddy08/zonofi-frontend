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
import { ThemeContext } from '@zonofi/shared';

interface AppItemProps {
  setAppSubscription: (boolean) => void;
  appSubscription: boolean;
  appName: string;
  appDiscription: string;
  isEnterField: boolean;
}

export const AppItem: React.FC<AppItemProps> = ({
  setAppSubscription,
  appSubscription,
  appName,
  appDiscription,
  isEnterField,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [apiKey, setApiKey] = useState('');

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
          onValueChange={() => setAppSubscription(!appSubscription)}
          style={[
            styles.switch,
            {
              backgroundColor: appSubscription ? '#4481B4' : '#808285',
            },
          ]}
          color="#fff"
          trackColor={{ false: '#808285', true: '#4481B4' }}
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
        {/* <TouchableOpacity  
            onPress={() => Linking.openURL('http://google.com')}
        >
          <Text
            style={[
              {
                color: theme.highlight.secondary,                                                  
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 14,
              },
            ]}
          >
            Configure
          </Text>
        </TouchableOpacity> */}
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
    alignItems: 'center',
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
