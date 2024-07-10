import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { ThreadDetailItem, ThreadDetailItemProps } from './thread-detail-item';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

export interface ThreadSectionProps {
  title?: string;
  items: ThreadDetailItemProps[];
  showAll?: boolean | 'always';
  onShowAllToggle?: () => void;
}

export const ThreadDetailSection = (props: ThreadSectionProps) => {
  const ItemFun = () => {
    const itemsToShow =
      Boolean(props?.showAll) || props?.showAll === 'always'
        ? props?.items
        : props?.items.slice(0, 5);

    return itemsToShow.map((item, index) => (
      <View key={index}>
        <ThreadDetailItem {...item} />
        {index !== itemsToShow.length - 1 && (
          <Divider style={[globalStyles.divider, globalStyles.mV16]} />
        )}
      </View>
    ));
  };

  return (
    <View style={styles.container}>
      {props?.title && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.mL16,
            globalStyles.mB24,
            { color: colors['lightTheme'].secondaryBlack, letterSpacing: 1 },
          ]}
        >
          {props?.title}
        </Text>
      )}
      {ItemFun()}
      {props?.showAll !== 'always' &&
        props?.items.length > 5 &&
        !props?.showAll && (
          <>
            <Divider style={[globalStyles.divider, globalStyles.mV16]} />
            <TouchableOpacity onPress={props?.onShowAllToggle}>
              <Text
                style={[
                  globalStyles.mV6,
                  globalStyles.ttHovesMedium16,
                  globalStyles.mL20,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {Strings.SEE_ALL}
              </Text>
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
