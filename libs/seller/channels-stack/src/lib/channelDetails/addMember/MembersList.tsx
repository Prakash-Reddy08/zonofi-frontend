import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

export interface MemberListProps {
  item: any;
  selectMember: any;
  itemClicked: (item:any)=> void;
}

const MembersList: React.FC<MemberListProps> = ({
  item,
  selectMember,
  itemClicked,
}) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const name = item?.name ?? 'unknown';
  const mobile = item?.mobile.slice(3);
  const profilePic = item?.profilePic ?? '';
  const isSelected = selectMember.get(`${item.userId}`);
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => {
        itemClicked(item);
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {/* <CustomAvatar
          style={styles.imageStyle}
          userName={name}
          source={profilePic}
          title={imageTitle(name, 1)}
        /> */}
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
        ]}
      >
        {isSelected && (
          <Icon type="ionicon" name="checkmark" style={styles.ionIconStyle} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  },
  imageStyle: {
    width: 52,
    height: 52,
    borderRadius: 26,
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
    padding: 2,
    paddingHorizontal: 4,
    borderRadius: 4,
    marginLeft: 8,
    alignSelf: 'center',
  },
  circleView: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ionIconStyle: {
    color: '#fff',
    fontSize: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default MembersList;
