import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, useWindowDimensions } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Avatar } from '../../common';
import Icon from 'react-native-easy-icon';

interface ForwardItem {
    key: number;
    entity: string;
    selected: boolean;
}

interface ForwardProps {
    data: ForwardItem[];
    title: string;
    updateData: (data: ForwardItem[]) => void;
}

const ForwardThreadList: React.FC<ForwardProps> = React.memo(({ data, title, updateData }) => {
    const [items, setItems] = useState<ForwardItem[]>(data);
    const { width } = useWindowDimensions();

    useEffect(() => {
        setItems(data);
    }, [data]);

    const handleSelect = (key: number) => {
        const updatedItems = items.map(item =>
            item.key === key ? { ...item, selected: !item.selected } : item
        );
        setItems(updatedItems);
        updateData(updatedItems);
    };

    return (
        <View style={[globalStyles.flex1, globalStyles.pH16, { backgroundColor: colors['lightTheme'].cloudedPearl }]}>
            <Text style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.mT20,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack }
            ]}>{title}</Text>

            <FlatList
                extraData={items}
                data={items}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item, index }) => {
                    return (
                        <TouchableOpacity onPress={() => handleSelect(item.key)}>
                            <View style={[
                                globalStyles.flexRow,
                                globalStyles.alignItemsCenter,
                                globalStyles.pV16,
                                index === 0 && globalStyles.borderRdTop16,
                                index === items?.length - 1 && globalStyles.bottomBorderR16,
                                { backgroundColor: colors['lightTheme'].white }
                            ]}>
                                <Avatar
                                    title={item?.entity}
                                    size={36}
                                    labelStyles={[globalStyles.ttHovesMedium12, { color: colors['lightTheme'].tertiaryTextBlack }]}
                                />
                                <View style={[globalStyles.flex1, globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pR18]}>
                                    <Text style={[
                                        globalStyles.ttHovesMedium16,
                                        { color: colors['lightTheme'].primaryTextBlack }
                                    ]}>{item?.entity}</Text>
                                    <Icon
                                        type="ionicon"
                                        name={item.selected ? "checkmark-circle" : "ellipse-outline"}
                                        size={20}
                                        color={item.selected ? colors['lightTheme'].brandiesBlue : colors['lightTheme'].textSecondaryGRey}
                                    />
                                </View>
                            </View>
                            {
                                index != items?.length - 1 &&
                                <View style={{
                                    width: width / 6.5,
                                    height: 2,
                                    backgroundColor: 'white',
                                    alignSelf: 'flex-start'
                                }} />
                            }
                        </TouchableOpacity>
                    );
                }}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
});

export default ForwardThreadList;