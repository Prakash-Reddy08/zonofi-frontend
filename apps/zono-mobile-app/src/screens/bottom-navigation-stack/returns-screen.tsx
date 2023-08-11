import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { Text, View } from 'react-native';
import {
  LatestReturnCard,
  SearchBar,
  Strings,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';

const ICON_SIZE = 28;
export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.mH12,
            globalStyles.mT10,
          ]}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold18,
              { color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.RETURNS}
          </Text>
          <Icon
            name="sliders"
            type="font-awesome"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </View>
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.mV12,
            globalStyles.mR12,
          ]}
        >
          <SearchBar placeholder={Strings.SEARCH_RETURNS} />
        </View>
      </View>

      <FlatList
        data={[1, 2, 3]}
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <LatestReturnCard isLatest={false} />}
      />
    </SafeAreaView>
  );
};
