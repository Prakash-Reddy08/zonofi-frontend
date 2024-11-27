import { useMemo } from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Text } from '../common';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ThreadDetailItem, ThreadDetailItemProps } from './thread-detail-item';

export interface ThreadSectionProps {
  title?: string;
  items: ThreadDetailItemProps[];
  showAll?: boolean | string;
  onShowAllToggle?: () => void;
  showRemainingText?: string;
}

export const ThreadDetailSection = (props: ThreadSectionProps) => {
  const { title, items, showAll, onShowAllToggle, showRemainingText } = props;

  const allItemsToShow = useMemo(() => {
    return showAll || showAll === 'always' ? items : items.slice(0, 5);
  }, [showAll, items]);

  const ItemFun = () => {
    return allItemsToShow?.map((item, index) => (
      <View key={index}>
        <ThreadDetailItem {...item} />
        {index !== allItemsToShow?.length - 1 && (
          <Divider style={[globalStyles.divider, globalStyles.mV16]} />
        )}
      </View>
    ));
  };

  const textStyle = [
    globalStyles.mV6,
    globalStyles.ttHovesMedium16,
    { color: colors['lightTheme'].secondaryBlack },
  ];

  return (
    <View style={styles.container}>
      {title && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.mL16,
            globalStyles.mB24,
            { color: colors['lightTheme'].secondaryBlack, letterSpacing: 1 },
          ]}
        >
          {title}
        </Text>
      )}
      {ItemFun()}
      {showAll !== 'always' && items.length > 5 && !showAll && (
        <>
          <Divider style={[globalStyles.divider, globalStyles.mV16]} />
          <TouchableOpacity
            onPress={onShowAllToggle}
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pL20,
              globalStyles.pR12,
            ]}
            activeOpacity={0.7}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text style={[...textStyle]}>{Strings.SEE_ALL}</Text>
              {!!showRemainingText && (
                <Text style={textStyle}>
                  {` ${
                    Number(items?.length) - Number(allItemsToShow?.length)
                  } ${showRemainingText}`}
                </Text>
              )}
            </View>

            <Icon
              type={'entypo'}
              name={'chevron-thin-right'}
              color={colors['lightTheme'].textSecondaryGRey}
              size={18}
              style={[globalStyles.mT2]}
            />
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...globalStyles.pV20,
    ...globalStyles.mT12,
    ...globalStyles.width100,
    ...globalStyles.borderRd12,
    backgroundColor: colors['lightTheme'].white,
  },
});
