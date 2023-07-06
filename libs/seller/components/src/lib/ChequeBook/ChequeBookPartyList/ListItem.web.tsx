import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import CustomAvatar from '../../CustomAvatar';
import { AnalyticsService, imageTitle } from '@zonofi/seller-utilities';

const ListItem = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { item, onPressChannel, id, tabIndex } = props;
  return (
    <TouchableOpacity
      style={styles.itemView}
      onPress={() => {
        onPressChannel(id, item?.customerName);
        AnalyticsService.logEvent({
          category: 'ChequeBook',
          action: 'cheque_party_clicked',
        });
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={item?.customerName}
          source={item?.profilePic ?? ''}
          title={imageTitle(item?.customerName, 1)}
        />
        <View
          style={{
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={[
              fonts.semiBold,
              fontSize.p1,
              { color: colors.white, flexWrap: 'wrap', width: 200 },
            ]}
          >
            {item?.customerName}
          </Text>
          {tabIndex === 1 && (
            <Text
              style={[
                fonts.regular,
                {
                  color: '#9295a5',
                  flexWrap: 'wrap',
                  width: 200,
                  fontSize: 12,
                },
              ]}
            >
              {item?.customerCode ?? ''}
            </Text>
          )}
        </View>
      </View>
      <Icon
        type="feather"
        name="chevron-right"
        size={34}
        color="#9295a5"
        style={styles.icon}
      />
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  itemView: {
    alignItems: 'center',
    flexDirection: 'row',
    width: 300,
    height: 64,
    backgroundColor: '#21222b',
    borderRadius: 6,
    justifyContent: 'space-between',
    margin: 8,
    paddingHorizontal: 6,
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: '5rem',
    backgroundColor: '#9295a5',
    marginRight: '12rem',
  },
  icon: {
    marginRight: '0rem',
  },
});

export default ListItem;
