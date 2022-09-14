import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle, AnalyticsService } from '@zonofi/seller-helpers';

const ListItem = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { item, onPressChannel, tabIndex } = props;
  return (
    <TouchableOpacity
      style={styles.itemView}
      onPress={() => {
        onPressChannel(item?.id, item?.customerName);
        AnalyticsService.logEvent({
          category: 'Ledgers',
          action: 'ledger_party_clicked',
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
