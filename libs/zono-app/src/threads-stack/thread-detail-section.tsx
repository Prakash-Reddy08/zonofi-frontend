import { StyleSheet, View } from 'react-native';
import { ThreadDetailItem, ThreadDetailItemProps } from './thread-detail-item';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';

export const ThreadDetailSection = (props: {Items: ThreadDetailItemProps[]}) => {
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
  return <View style={styles.container}>{ItemFun()}</View>;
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
