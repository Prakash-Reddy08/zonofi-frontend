import {
  PoFile,
  getActivePoOrderFiles,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  PoDetailsPrimaryInfo,
  PoProductsList,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CartStackNavProps } from '../../navigation';
import _ from 'lodash';

export const PoDetailsScreen: React.FC<
  CartStackNavProps<'PoDetailsScreen'>
> = ({ navigation, route }) => {
  const poDetails = useAppSelector(getActivePoOrderFiles);
  let foundPoDetail: PoFile;
  if (route?.params?.id) {
    foundPoDetail = poDetails.find((val) => val.id === route?.params?.id);
  }
  console.log(
    poDetails,
    route.params.id,
    poDetails.find((val) => val.id === route?.params?.id),
    'POR'
  );
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <ScrollView>
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
        >
          {!_.isNil(foundPoDetail) && (
            <View>
              <PoDetailsPrimaryInfo item={foundPoDetail} />
            </View>
          )}

          <View style={[globalStyles.mH8]}>
            <PoProductsList data={foundPoDetail.lines} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
