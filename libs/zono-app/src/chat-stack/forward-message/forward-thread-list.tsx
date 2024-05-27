import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, useWindowDimensions } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar, SectionList } from '../../common';
import Icon from 'react-native-easy-icon';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { ACTUAL_WIDTH } from '../../constants';

export interface ForwardItem {
    type: string;
    key: number;
    entity: string;
    selected: boolean;
    isFirst: boolean;
    isLast: boolean
}

interface ForwardProps {
    data: { title: string; data: ForwardItem[] }[];
    title?: string;
    updateData: (data: any, type: string) => void;
    showSpace: number,
}

interface RenderItemProps {
    item: ForwardItem;
}

const ForwardThreadList: React.FC<ForwardProps> = React.memo(({ data, updateData, showSpace }) => {
    const { width } = useWindowDimensions();

    const handleSelect = useCallback((key: number, sectionType: string) => {
        const updatedSections = data.map(section => {
            if (section.data.some(item => item.type === sectionType)) {
                const updatedItems = section.data.map(item =>
                    item.key === key ? { ...item, selected: !item.selected } : item
                );
                return { ...section, data: updatedItems };
            }
            return section;
        });
        updateData(updatedSections, sectionType);
    }, [data, updateData]);

    const RenderItem: React.FC<RenderItemProps> = ({ item }) => {
        return (
            <TouchableOpacity activeOpacity={0.8} onPress={() => handleSelect(item.key, item.type)}>
                <View style={[
                    globalStyles.flexRow,
                    globalStyles.alignItemsCenter,
                    globalStyles.pV16,
                    item?.isFirst && globalStyles.borderRdTop16,
                    item?.isLast && globalStyles.bottomBorderR16,
                    { backgroundColor: colors['lightTheme'].white }
                ]}>
                    <Avatar
                        title={item?.entity}
                        size={36}
                        labelStyles={[
                            globalStyles.ttHovesMedium12,
                            { color: colors['lightTheme'].tertiaryTextBlack }
                        ]}
                    />
                    <View style={[
                        globalStyles.flex1,
                        globalStyles.flexRowAlCenterJcSpaceBetn,
                        globalStyles.pR18
                    ]}>
                        <Text style={[
                            globalStyles.ttHovesMedium16,
                            { color: colors['lightTheme'].primaryTextBlack }
                        ]}>{item?.entity}</Text>
                        <Icon
                            type="ionicon"
                            name={item?.selected ? "checkmark-circle" : "ellipse-outline"}
                            size={20}
                            color={item?.selected ? colors['lightTheme'].brandiesBlue : colors['lightTheme'].textSecondaryGRey}
                        />
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    return (
        <Animated.View
            entering={SlideInDown.duration(300)}
            exiting={SlideOutDown.duration(300)}
            style={[
                globalStyles.flex1, globalStyles.pH16,
                { backgroundColor: colors['lightTheme'].cloudedPearl }
            ]}>

            <SectionList
                sections={data}
                keyExtractor={(item, index) => index.toString()}
                renderTitle={(title) => {
                    return (
                        <Text style={[
                            globalStyles.ttHovesDemiBold10,
                            globalStyles.mT20,
                            globalStyles.mB12,
                            { color: colors['lightTheme'].secondaryBlack }
                        ]}>{title}</Text>
                    )
                }}
                renderListItem={(item) => {
                    return (
                        <>
                            <RenderItem
                                item={item}
                            />
                            {!item?.isLast &&
                                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
                                    <View style={[
                                        globalStyles.height1,
                                        globalStyles.alignSelfFlexStart,
                                        {
                                            width: ACTUAL_WIDTH / 3.8,
                                            backgroundColor: colors['lightTheme'].white,
                                        }]}
                                    />
                                    <View style={[
                                        globalStyles.height1,
                                        globalStyles.alignSelfFlexStart,
                                        {
                                            width: ACTUAL_WIDTH / 1.2,
                                            backgroundColor: colors['lightTheme'].grey50Opacity,
                                        }]}
                                    />
                                </View>
                            }
                        </>
                    );
                }}
                showsVerticalScrollIndicator={false}
            />
            {showSpace === data.length - 1 &&
                <View style={[
                    globalStyles.height25,
                    { backgroundColor: colors['lightTheme'].cloudedPearl }]}
                />
            }
        </Animated.View>
    );
});

export default ForwardThreadList;