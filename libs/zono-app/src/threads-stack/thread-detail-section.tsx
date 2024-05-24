import { StyleSheet, View, Text } from 'react-native';
import { ThreadDetailItem, ThreadDetailItemProps } from './thread-detail-item';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';

export interface ThreadSectionProps {
  title?: string;
  Items: ThreadDetailItemProps[];
}

export const ThreadDetailSection = (props: ThreadSectionProps) => {
  const ItemFun = () => {
    return props?.Items.map((item, index) => {
      return (
        <>
          <ThreadDetailItem {...item} />
          {index !== props?.Items.length - 1 && (
            <Divider style={[globalStyles.divider, globalStyles.mV16]} />
          )}
        </>
      );
    });
  };
  return (
    <View style={styles.container}>
      {props?.title && (
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.mL16,
            globalStyles.mB24,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {props?.title}
        </Text>
      )}
      {ItemFun()}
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
