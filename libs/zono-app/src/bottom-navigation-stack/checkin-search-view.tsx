import React from 'react';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import { ACTUAL_HEIGHT, Strings } from '../constants';
import {
    RecentSearchTypes,
    dispatch,
    getRecentSearches,
    getSearchKey,
    updateSearchKey,
    useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FlashList } from '@shopify/flash-list/src';
import Icon from 'react-native-easy-icon';
import { SearchEmptyView } from '../common';


export const CheckInSearchView = (props: {
    isLoading: any; recordsFound: number; recentSearchType: string;
}) => {
    const searchedKey = useAppSelector(getSearchKey);
    const recentSearches = useAppSelector(getRecentSearches);
    console.log('searchedKey-==-=--==->', searchedKey)
    console.log('recentSearches-==-=--==->', recentSearches)
    return (
        <Animated.View
            entering={SlideInDown.duration(300)}
            exiting={SlideOutDown.duration(300)}
            style={[
                globalStyles.flex1,
                { backgroundColor: colors['lightTheme'].background },
            ]}
        >
            <View
                style={[
                    globalStyles.flex1,
                    globalStyles.mT16,
                    globalStyles.borderRd8,
                    // globalStyles.pH12,
                ]}>
                {searchedKey === '' ? (
                    <Text
                        style={[
                            globalStyles.ttHovesDemiBold10,
                            globalStyles.pH12,
                            { color: colors['lightTheme'].textPrimary },
                        ]}
                    >
                        {Strings.RECENT_SEARCH}
                    </Text>
                ) : (
                    props.recordsFound !== 0 && (
                        <View
                            style={[
                                globalStyles.flexRowAlCenterJcSpaceBetn,
                                globalStyles.pH16,
                                globalStyles.mB6,
                            ]}
                        >
                            <Text
                                style={[
                                    globalStyles.ttHovesMedium12,
                                    { color: colors['lightTheme'].textPrimary },
                                ]}
                            >
                                {Strings.X_RECORDS_FOUND.replace(
                                    'X',
                                    props.recordsFound?.toString()
                                ).replace('Y', props.recentSearchType?.toLowerCase())}
                            </Text>
                            <Text
                                onPress={() => dispatch(updateSearchKey(''))}
                                style={[
                                    { color: colors['lightTheme'].textFour },
                                    globalStyles.ttHovesDemiBold12,
                                ]}
                            >
                                {Strings.CLEAR_ALL}
                            </Text>
                        </View>
                    )
                )}

                {searchedKey === '' ? (
                    <FlashList
                        data={recentSearches[props.recentSearchType]}
                        estimatedItemSize={60}
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => <RecentSearchItem item={item} />}
                        style={{ overflow: 'visible' }}
                        contentContainerStyle={{ paddingHorizontal: 12 }}
                    />
                ) : props.isLoading ? (
                    <ActivityIndicator
                        color={colors?.lightTheme?.black}
                        size={'large'}
                        style={[
                            {
                                ...globalStyles?.height32,
                                position: 'relative',
                                top: ACTUAL_HEIGHT * 0.2,
                            },
                        ]}
                    />
                ) : (
                    // <FlashList
                    //     data={searchedResponseItems}
                    //     estimatedItemSize={200}
                    //     showsVerticalScrollIndicator={false}
                    //     renderItem={renderItem}
                    //     ListEmptyComponent={<SearchEmptyView />}
                    //     style={{ overflow: 'visible' }}
                    //     contentContainerStyle={{ paddingHorizontal: 12 }}
                    // />
                    <>
                    </>
                )}
            </View>


        </Animated.View>
    )
}

interface RecentSearchProps {
    item: string;
}

const RecentSearchItem: React.FC<RecentSearchProps> = ({ item }) => {
    return (
        <TouchableOpacity
            onPress={() => {
                dispatch(updateSearchKey(item));
            }}
            style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}
        >
            <Icon
                name="back-in-time"
                type="entypo"
                color={colors['lightTheme'].grey}
                size={16}
            />
            <Text
                style={[
                    globalStyles.poppinMedium16,
                    globalStyles.mL8,
                    { color: colors['lightTheme'].grey },
                ]}
            >
                {item}
            </Text>
        </TouchableOpacity>
    );
};
