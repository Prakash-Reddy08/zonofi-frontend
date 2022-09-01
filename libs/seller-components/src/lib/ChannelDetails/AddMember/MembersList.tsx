import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import CustomAvatar from '../../../Common/Components/CustomAvatar';
import { imageTitle } from '../../../Common/Utils/image';

const MembersList = (props) => {
  const { item, selectMember, itemClicked } = props;
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  let name = item?.name ?? 'unknown';
  let mobile = item?.mobile.slice(3);
  let profilePic = item?.profilePic ?? '';
  let isSelected = selectMember.get(`${item.userId}`);
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        itemClicked(item);
      }}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <CustomAvatar
          style={styles.imageStyle}
          userName={name}
          source={profilePic}
          title={imageTitle(name, 1)}
        />
        <View style={{ marginHorizontal: 12 }}>
          <Text style={[fonts.medium, fontSize.p2, { color: colors.white }]}>
            {name}
          </Text>
          <Text style={[fonts.regular, fontSize.p1, { color: '#9295a5' }]}>
            +91 {mobile}
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.circleView,
          {
            borderWidth: isSelected ? 0 : 1,
            borderColor: '#9295a5',
            backgroundColor: isSelected ? '#00c17f' : 'transparent',
          },
        ]}>
        {isSelected && (
          <Ionicons name="checkmark" style={styles.ionIconStyle} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: '10rem',
    marginHorizontal: '20rem',
  },
  imageStyle: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
    borderWidth: 4,
    backgroundColor: '#9295a5',
  },
  textStyle: {
    backgroundColor: '#87e2bd',
    color: '#21222b',
    padding: '2rem',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '8rem',
    alignSelf: 'center',
  },
  circleView: {
    width: '34rem',
    height: '34rem',
    borderRadius: '17rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ionIconStyle: {
    color: '#fff',
    fontSize: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MembersList;
