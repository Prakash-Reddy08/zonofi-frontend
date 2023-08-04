import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { Text, View } from 'react-native';
import {
  LatestReturnCard,
  SearchBar,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';
export const ReturnsScreen: React.FC<
  BottomNavigationStackNavProps<'ReturnsScreen'>
> = () => {
  return (
    <SafeAreaView
      style={[
        {
          backgroundColor: colors['lightTheme'].tertiary,
          flex: 1,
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
            Returns
          </Text>
          <Icon
            name="sliders"
            type="font-awesome"
            size={28}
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
          <SearchBar placeholder="Search Returns" />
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
