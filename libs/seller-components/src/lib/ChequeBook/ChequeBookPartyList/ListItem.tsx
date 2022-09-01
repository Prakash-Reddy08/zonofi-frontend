import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import {Feather} from '@expo/vector-icons';
import {useTheme} from 'react-native-paper';
import CustomAvatar from '../../../Common/Components/CustomAvatar';
import {imageTitle} from '../../../Common/Utils/image';
import {AnalyticsService} from '../../../Analytics';

const ListItem = (props) => {
  const theme = useTheme() as any;
  const {colors, fonts, fontSize} = theme;
  const {id, item, onPressChannel} = props;
  console.log('34214124', item);

  return (
    <TouchableOpacity
      style={styles.itemView}
      onPress={() => {
        onPressChannel(id);
        AnalyticsService.logEvent({
          category: 'ChequeBook',
          action: 'cheque_party_clicked',
        });
      }}>
      <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={item?.customerName}
          source={item?.profilePic ?? ''}
          title={imageTitle(item?.customerName, 1)}
        />
        <Text
          style={[
            fonts.semiBold,
            fontSize.p3,
            {color: colors.white, width: '72%'},
          ]}>
          {item?.customerName}
        </Text>
      </View>
      <Feather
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
    paddingTop: '15rem',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  imageStyle: {
    width: '54rem',
    height: '54rem',
    borderRadius: '27rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: '5rem',
    backgroundColor: '#9295a5',
    marginRight: '12rem',
  },
  icon: {
    marginRight: '-10rem',
  },
});

export default ListItem;
