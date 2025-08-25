import React, { PropsWithChildren } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, { SlideInRight, SlideOutLeft } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { ActivityIndicator, Divider } from 'react-native-paper';
import { ACTUAL_HEIGHT } from '../constants';
import {
  RecentSearchTypes,
  clearRecentSearches,
  dispatch,
  getRecentSearches,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SearchEmptyView } from './search-empty-view';
import { FlashList } from '@shopify/flash-list/src';
import Icon from 'react-native-easy-icon';
import { Text } from './text';
import { SearchType } from '../types';
import { ImageSearchLoader } from './image-search-loader';
import { Strings } from '../locales';
interface SearchViewProps<T> {
  recentSearchType: RecentSearchTypes;
  searchedResponseItems: T[];
  searchListElement?: (item: T, index: number) => JSX.Element;
  searchListHeader?: (item: string, index: number) => JSX.Element;
  isLoading?: boolean;
  isPaginatedLoading?: boolean;
  recordsFound?: number;
  isSearchListHeaderPresent?: boolean;
  isDividerVisible?: boolean;
  extraData?: any;
  onEndReached?: () => void;
  isShowInitialData?: boolean;
  searchType?: SearchType;
  onEndReachedThreshold?: number;
}
export const SearchView = <T,>({
  recentSearchType,
  searchedResponseItems,
  searchListElement,
  isLoading = false,
  isPaginatedLoading = false,
  recordsFound = 0,
  searchListHeader,
  isSearchListHeaderPresent,
  isDividerVisible,
  extraData,
  onEndReached,
  onEndReachedThreshold,
  isShowInitialData,
  searchType = SearchType.TEXT,
}: PropsWithChildren<SearchViewProps<T>>): JSX.Element => {
  const searchedKey = useAppSelector(getSearchKey);
  const recentSearches = useAppSelector(getRecentSearches);

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    if (typeof item === 'string' && isSearchListHeaderPresent) {
      return searchListHeader?.(item, index);
    }
    return searchListElement?.(item, index);
  };

  return (
    <Animated.View
      entering={SlideInRight.duration(300)}
      exiting={SlideOutLeft.duration(300)}
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <View
        style={[globalStyles.flex1, globalStyles.mT6, globalStyles.borderRd8]}
      >
        {!isShowInitialData &&
          (searchedKey === '' ? (
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pL16,
                globalStyles.pR8,
                globalStyles.mT10,
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold10,
                  {
                    color: colors['lightTheme'].textPrimary,
                    letterSpacing: 1,
                  },
                ]}
              >
                {Strings.RECENT_SEARCH}
              </Text>

              {recentSearches[recentSearchType]?.length > 0 && (
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() =>
                    dispatch(clearRecentSearches(recentSearchType))
                  }
                  style={[globalStyles.p10]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold12,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.CLEAR_ALL}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            recordsFound !== 0 && (
              <View
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.pL16,
                  globalStyles.pR18,
                  globalStyles.mB6,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold10,
                    {
                      color: colors['lightTheme'].textPrimary,
                      letterSpacing: 1,
                    },
                  ]}
                >
                  {Strings.X_RECORDS_FOUND.replace(
                    'X',
                    recordsFound?.toString(),
                  ).replace('Y', recentSearchType.toUpperCase())}
                </Text>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => dispatch(updateSearchKey(''))}
                >
                  <Text
                    style={[
                      { color: colors['lightTheme'].brandiesBlue },
                      globalStyles.ttHovesDemiBold12,
                    ]}
                  >
                    {Strings.CLEAR_ALL}
                  </Text>
                </TouchableOpacity>
              </View>
            )
          ))}
        {!isShowInitialData && searchedKey === '' ? (
          <FlashList
            keyboardShouldPersistTaps={'handled'}
            data={recentSearches[recentSearchType] as string[]}
            estimatedItemSize={60}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const isLast =
                index === recentSearches[recentSearchType]?.length - 1;
              return (
                <RecentSearchItem item={item} index={index} islast={isLast} />
              );
            }}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingBottom: 16,
              paddingTop: 6,
            }}
          />
        ) : isLoading ? (
          searchType === SearchType.IMAGE ? (
            <ImageSearchLoader isLoading={isLoading} />
          ) : (
            <ActivityIndicator
              color={colors?.lightTheme?.black}
              size={'small'}
              style={[
                {
                  ...globalStyles?.height32,
                  position: 'relative',
                  top: ACTUAL_HEIGHT * 0.2,
                },
              ]}
            />
          )
        ) : (
          <FlashList
            keyboardShouldPersistTaps={'handled'}
            data={searchedResponseItems}
            estimatedItemSize={200}
            showsVerticalScrollIndicator={false}
            renderItem={renderItem}
            ListEmptyComponent={
              searchType === SearchType.IMAGE ? (
                <ImageSearchLoader isLoading={isLoading} />
              ) : (
                <SearchEmptyView />
              )
            }
            ListFooterComponent={
              isPaginatedLoading ? (
                <ActivityIndicator
                  size={'small'}
                  color={colors['lightTheme'].secondaryBlack}
                  style={[globalStyles.mT5]}
                />
              ) : null
            }
            contentContainerStyle={
              !(isLoading && searchType === SearchType.IMAGE) && {
                paddingHorizontal: 16,
                paddingTop: 6,
                paddingBottom: 30,
              }
            }
            extraData={extraData}
            onEndReachedThreshold={onEndReachedThreshold}
            onEndReached={onEndReached}
          />
        )}
      </View>
    </Animated.View>
  );
};

interface RecentSearchProps {
  item: string;
  index?: number;
  islast?: boolean;
}

const RecentSearchItem: React.FC<RecentSearchProps> = ({
  item,
  index,
  islast,
}) => {
  return (
    <>
      <TouchableOpacity
        onPress={() => {
          dispatch(updateSearchKey(item));
        }}
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          globalStyles.pV12,
          index === 0 && globalStyles.topBorderR16,
          islast && globalStyles.bottomBorderR16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <View
            style={[
              globalStyles.p12,
              globalStyles.borderRd100,
              {
                backgroundColor: colors['lightTheme'].cloudedPearl,
              },
            ]}
          >
            <Icon
              name="back-in-time"
              type="entypo"
              color={colors['lightTheme'].primaryTextBlack}
              size={18}
            />
          </View>

          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mL8,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {item}
          </Text>
        </View>

        <View>
          <Icon
            type={'entypo'}
            name={'chevron-thin-right'}
            color={colors['lightTheme'].textSecondaryGRey}
            size={18}
          />
        </View>
      </TouchableOpacity>
      {!islast && <Divider style={[globalStyles.divider]} />}
    </>
  );
};
