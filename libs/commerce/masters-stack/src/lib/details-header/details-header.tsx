import React, { useContext } from 'react';
import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import DownloadButton from '../download-button/download-button';

/* eslint-disable-next-line */
export interface DetailsHeaderProps {
  value?: string;
  tagRequired?: boolean;
  tag?: string;
  goBack: () => void;
  status?: string;
}

export const DetailsHeader: React.FC<DetailsHeaderProps> = ({
  value,
  tagRequired,
  tag,
  goBack,
  status,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(value, 'headerId');
  return (
    <LinearGradientCard cardStyle={styles.container}>
      <View style={styles.left}>
        <Icon
          type={'entypo'}
          name={'chevron-thin-left'}
          style={{ marginRight: 12 }}
          onPress={goBack}
          size={16}
        />
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {value}
        </Text>
        {tagRequired && (
          <OrderStatusTags orderStatus={status ?? '-'} inList={true} />
        )}
      </View>
      <View style={styles.right}>
        {/* <Icon
          type={'octicon'}
          name={'checklist'}
          color={'#4481B4'}
          style={{ marginRight: 12 }}
          size={16}
        />
        <Text
          style={{
            color: '#4481B4',
            fontSize: 16,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          Order Logs
        </Text> */}
        <DownloadButton id={0} />
      </View>
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    marginTop: 10,
    marginHorizontal: 10,
    height: 56,
    alignItems: 'center',
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 5,
  },
});
export default DetailsHeader;
