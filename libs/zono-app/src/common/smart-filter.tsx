import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef } from 'react';
import { BlurBackground } from './blur-background';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';
import { CheckBoxItem } from './checkbox-item';

interface RNSmartFilterProps {}

export const RNSmartFilter = forwardRef(
  (
    props: RNSmartFilterProps,
    ref: React.MutableRefObject<BottomSheetModal>
  ) => {
    // variables
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    // callbacks
    const handlePresentModalPress = React.useCallback(() => {
      ref.current?.present();
    }, []);
    const handleCloseModalPress = React.useCallback(() => {
      ref.current?.close();
    }, []);
    return (
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        backdropComponent={() => <BlurBackground />}
      >
        <View style={[globalStyles.flexColumn]}>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH16]}
          >
            <TouchableOpacity onPress={handleCloseModalPress}>
              <Icon
                type="feather"
                name="x"
                color={colors['lightTheme'].grey}
                size={30}
              />
            </TouchableOpacity>

            <Text
              style={[
                globalStyles.poppinSemiBold18,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.FILTERS_SORT}
            </Text>
            <TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLEAR_ALL}
              </Text>
            </TouchableOpacity>
          </View>
          <Divider style={[globalStyles.divider]} />
          <View style={[globalStyles.flexRow]}>
            <View style={[globalStyles.flexColumn, globalStyles.flex40Percent]}>
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pV12,
                  globalStyles.pH16,
                  {
                    backgroundColor:
                      colors['lightTheme'].brandiesBlue10PercentOpacity,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold16,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  Sort
                </Text>
                <Icon name="dot-single" type="entypo" color="red" size={32} />
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold12,
                  globalStyles.mT24,
                  globalStyles.pH16,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                Filters
              </Text>
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pV12,
                  globalStyles.pH16,
                ]}
              >
                <Text
                  style={[
                    globalStyles.poppinSemiBold16,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  Sort
                </Text>
                <Icon name="dot-single" type="entypo" color="red" size={32} />
              </TouchableOpacity>
            </View>
            <Divider style={[{ height: '300%', width: 1 }]} />
            <View
              style={[
                globalStyles.flexColumn,
                globalStyles.flex60Percent,
                globalStyles.pH20,
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinMedium14,
                  globalStyles.mT20,
                  { color: colors['lightTheme'].grey },
                ]}
              >
                ORDER TYPE
              </Text>
              <CheckBoxItem text="All" />
              <CheckBoxItem text="Upload Order" />
              <CheckBoxItem text="Email Order" />
              <CheckBoxItem text="ERP Order" />
              <CheckBoxItem text="Recommended Order" />
              {/* <Text
              style={[
                globalStyles.poppinMedium14,
                globalStyles.mT20,
                { color: colors['lightTheme'].grey },
              ]}
            >
              BY PTS
            </Text>
            <RadioButtonItem text="Low to High" />
            <RadioButtonItem text="High to Low" /> */}
            </View>
          </View>
        </View>
      </BottomSheetModal>
    );
  }
);
