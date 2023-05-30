import React, { useContext } from 'react';
import { View, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { CustomAvatar } from '../../lib';
import { imageTitle, LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { useTheme } from 'react-native-paper';
import { white } from 'react-native-paper/lib/typescript/styles/colors';

interface LoadEarlierProps {
  channel: any;
  isLoading: boolean;
  showLoadEalier: boolean;
  loadEarlierMessages: () => void;
}

export const LoadEarlier: React.FC<LoadEarlierProps> = ({
  channel,
  showLoadEalier,
  isLoading,
  loadEarlierMessages,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themeOld = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = themeOld;

  let title = channel?.channelName ?? 'Unknown';
  return (
    <View style={styles.headerView}>
      <View>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={title}
          source={channel?.avatar}
          titleStyle={styles.imageTextStyle}
          title={imageTitle(title, 1)}
        />
        <Text
          style={[
            fonts.regular,
            fontSize.h2,
            //@ts-ignore
            {

              color: theme.text.primary, paddingTop: 10, paddingBottom: 5
            },
          ]}
        >
          {title}
        </Text>
        <Text
          style={[
            fonts.regular,
            fontSize.p1,
            { color: theme?.text?.primary, lineHeight: 17 },
          ]}
        >
          {channel?.description}
        </Text>
      </View>
      {showLoadEalier && (
        <TouchableOpacity
          onPress={() => loadEarlierMessages()}
          style={[{ backgroundColor: theme?.communication?.primaryButton?.background }, styles.loadView]}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              {
                //@ts-ignore
                color: theme?.communication?.primaryButton?.text,
                justifyContent: 'center',
                alignItems: 'center',
                paddingRight: 5,
              },
            ]}
          >
            {isLoading ? 'Loading' : 'Load earlier messages'}
          </Text>

          {isLoading && <View style={{ height: '100vh' }}>
            <View
              style={{
                borderWidth: 1,
                borderColor: theme?.table?.highlight,
                backgroundColor: theme.table.highlight,
                marginHorizontal: 10,

              }}
            ></View>
            <LoadingSpinner size={'small'} />
          </View>}
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  headerView: {
    paddingHorizontal: '25rem',
  },
  imageStyle: {
    width: '66rem',
    height: '66rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '33rem',
    marginTop: '10rem',
  },
  imageTextStyle: {
    fontSize: '30rem',
  },
  loadView: {

    alignSelf: 'center',
    borderRadius: '20rem',
    marginVertical: '15rem',
    paddingHorizontal: '14rem',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingVertical: '4rem',
  },
});
