import React, { useContext, useState } from 'react';
import {
  colors,
  customizeSvg,
  LinearGradientCard,
  ThemeContext,
} from '@zonofi/shared';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import DownloadButton from '../download-button/download-button';
import { CustomPopUp, SVGS } from '@zonofi/commerce-design-system';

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
  const [highlight, setHighlight] = useState(false);

  const highlightButton = (icon: any, id: number, content?: string) => {
    return (
      <CustomPopUp
        icon={
          <View
            style={[
              styles.button,
              highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected,
            ]}
          >
            <>
              {customizeSvg(icon, {
                fill: highlight ? theme.filter.highlight : theme.filter.text,
              })}
            </>
          </View>
        }
        event={'click'}
        arrow={true}
        color={'#9399B0'}
        arrowColor={'#9399B0'}
        handlePopupClick={() => setHighlight(true)}
        onClose={() => setHighlight(false)}
        padding={'10px'}
        border={{
          borderRadius: 3,
        }}
        content={
          <View>
            <Text
              style={{
                color: colors.white.color,
                fontSize: 12,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              {content}
            </Text>
          </View>
        }
      />
    );
  };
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
          <View style={{ marginLeft: 20 }}>
            <OrderStatusTags orderStatus={status ?? '-'} inList={false} />
          </View>
        )}
      </View>
      <View style={styles.right}>
        {highlightButton(
          SVGS.ReOrder,
          0,
          'To enable reordering, simply select an item from the below.'
        )}
        {/* {highlightButton(SVGS.OrderHistory, 1)} */}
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
  button: {
    paddingVertical: 9,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});
export default DetailsHeader;
