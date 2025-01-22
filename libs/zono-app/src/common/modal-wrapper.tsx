import {
  TouchableOpacity,
  View,
  ScrollView,
  useWindowDimensions,
  ActivityIndicator,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { AnimatedSearchBar } from './animated-search-bar';
import { Strings } from '../constants';
import { RecentSearchTypes } from '@zonofi/seller-rtk-store';
import { Text } from './text';
import { GradientButton } from './gradient-button';

interface ModalWrapperProps {
  title: string;
  leftText: string;
  rightText?: string;
  onLeftPress?: () => void;
  onBackdropPress?: () => void;
  onRightPress?: () => void;
  onSearchChangeText?: (text: string) => void;
  content: React.ReactNode;
  selectedThreads?: string;
  onActionPress?: () => void;
  loading?: boolean;
  onCrossIconPress?: () => void;
  recentSearchTypes?: RecentSearchTypes;
  requireSearchBar?: boolean;
  dividerStyle?: StyleProp<ViewStyle>;
  onBackAction?: () => void;
  requireBottomButton?: boolean;
  bottomButtonTitle?: string;
  onBottomButtonPress?: () => void;
  bottomButtonLoader?: boolean;
  isBottomButtonDisable?: boolean;
}

export const ModalWrapper = forwardRef(
  (props: ModalWrapperProps, ref: Ref<BottomSheetModal>) => {
    const {
      title,
      leftText,
      rightText,
      onLeftPress,
      onBackdropPress,
      onRightPress,
      onSearchChangeText,
      content,
      selectedThreads = '',
      onActionPress,
      loading = false,
      onCrossIconPress,
      recentSearchTypes,
      requireSearchBar = false,
      dividerStyle,
      onBackAction,
      requireBottomButton,
      bottomButtonTitle = '',
      onBottomButtonPress,
      bottomButtonLoader,
      isBottomButtonDisable,
    } = props;
    const { width } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const bottomViewHeight = 80;
    const snapPoints = React.useMemo(() => ['95%'], []);

    const BottomSelectedMessage = () => {
      return (
        <View
          style={[
            globalStyles.width100,
            globalStyles.flexRow,
            globalStyles.borderTop1,
            {
              height: bottomViewHeight,
              backgroundColor: colors['lightTheme'].silverGray,
              borderTopColor: colors['lightTheme'].grayishblue,
            },
          ]}
        >
          <View
            style={[
              globalStyles.pV22,
              globalStyles.pL16,
              { width: width / 1.3 },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesRegular16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {selectedThreads}
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[globalStyles.pV22, globalStyles.pL8, { width: width / 4 }]}
            onPress={onActionPress}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].brandiesBlue },
              ]}
            >
              {Strings.FORWARD}
            </Text>
          </TouchableOpacity>
        </View>
      );
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={true}
        enablePanDownToClose={false}
        onBackAction={onBackAction}
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <View style={[globalStyles.pH20]}>
            <View
              style={[
                globalStyles.flexRowAlStartJcSpaceBetn,
                globalStyles.mT10,
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onLeftPress}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {leftText}
                </Text>
              </TouchableOpacity>
              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {title}
                </Text>
              </View>

              {!!rightText &&
                (loading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].brandiesBlue}
                    style={[globalStyles.mR10]}
                  />
                ) : (
                  <TouchableOpacity activeOpacity={0.7} onPress={onRightPress}>
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold16,
                        { color: colors['lightTheme'].brandiesBlue },
                      ]}
                    >
                      {rightText}
                    </Text>
                  </TouchableOpacity>
                ))}
            </View>
            {requireSearchBar && (
              <AnimatedSearchBar
                placeholder={Strings.SEARCH}
                onChangeText={onSearchChangeText}
                showSearchIcon
                hideCancel
                onCrossIconPress={onCrossIconPress}
                recentSearchType={recentSearchTypes}
                autoFocus={false}
                iconColor={colors['lightTheme'].textSecondaryGRey}
                placeholderTextColor={colors['lightTheme'].textSecondaryGRey}
                placeHolderStyle={[
                  globalStyles.ttHovesMedium16,
                  globalStyles.pH6,
                  globalStyles.height40,
                  globalStyles.pV0,
                  globalStyles.width100,
                ]}
                ICON_SIZE={16}
                addHorizontalPadding={false}
              />
            )}
          </View>
          <Divider style={[globalStyles.dividerGray, dividerStyle]} />
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.flex1]}
          >
            {content}
          </ScrollView>
          {requireBottomButton && (
            <View
              style={[
                globalStyles.posAbsolute,
                globalStyles.posLeft16,
                globalStyles.posRight16,
                globalStyles.posBottom12,
              ]}
            >
              <GradientButton
                onPress={() => onBottomButtonPress?.()}
                text={bottomButtonTitle}
                gradientColor={Object.values(
                  colors.lightTheme.secondaryGradient
                )}
                disabled={isBottomButtonDisable}
                isLoading={bottomButtonLoader}
              />
            </View>
          )}
        </BottomSheetView>
        {!!selectedThreads.length && <BottomSelectedMessage />}
      </BottomSheetModalWrapper>
    );
  }
);
