import {
  TouchableOpacity,
  View,
  Text,
  ScrollView,
  useWindowDimensions,
  ActivityIndicator,
} from 'react-native';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalWrapper } from './bottom-sheet-modal-wrapper';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { AnimatedSearchBar } from './animated-search-bar';
import { Strings } from '../constants';
import { RecentSearchTypes } from '@zonofi/seller-rtk-store';

interface ModalWrapperProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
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
    } = props;
    const { width } = useWindowDimensions();
    const insets = useSafeAreaInsets();
    const statusBarHeight = insets.top;
    const activeOffsetY = [-300, 300];
    const bottomViewHeight = 80;

    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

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
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        enableDynamicSizing={true}
        onBackdropPress={onBackdropPress}
        topInset={statusBarHeight}
        activeOffsetY={activeOffsetY}
        hasBlur={false}
        enablePanDownToClose={false}
        containerStyle={[globalStyles.blurBackgroundStyle]}
      >
        <BottomSheetView
          onLayout={handleContentLayout}
          style={[globalStyles.flex1]}
        >
          <View style={[globalStyles.pH20]}>
            <View
              style={[
                globalStyles.flexRowAlStartJcSpaceBetn,
                globalStyles.mT10,
              ]}
            >
              <TouchableOpacity onPress={onLeftPress}>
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

              {!!rightText && (
                <>
                  {loading ? (
                    <ActivityIndicator
                      size={'small'}
                      color={colors['lightTheme'].brandiesBlue}
                      style={[globalStyles.mR10]}
                    />
                  ) : (
                    <TouchableOpacity onPress={onRightPress}>
                      <Text
                        style={[
                          globalStyles.ttHovesDemiBold16,
                          { color: colors['lightTheme'].brandiesBlue },
                        ]}
                      >
                        {rightText}
                      </Text>
                    </TouchableOpacity>
                  )}
                </>
              )}
            </View>
            <AnimatedSearchBar
              placeholder={Strings.SEARCH}
              onChangeText={onSearchChangeText}
              showSearchIcon
              hideCancel
              onCrossIconPress={onCrossIconPress}
              recentSearchType={recentSearchTypes}
            />
          </View>
          <Divider style={[globalStyles.dividerGray]} />
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[globalStyles.flex1]}
          >
            {content}
          </ScrollView>
        </BottomSheetView>
        {!!selectedThreads.length && <BottomSelectedMessage />}
      </BottomSheetModalWrapper>
    );
  }
);
