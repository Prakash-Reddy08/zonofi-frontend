import { useLinkTo } from '@react-navigation/native';
import { imageTitle } from '@zonofi/seller-utilities';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import CustomAvatar from '../CustomAvatar';

const CustomerListItem = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const { item, onClickActions } = props;
  const linkTo = useLinkTo();
  let companyName = item.companyName ?? 'Unknown';
  let customerCode = item.distributorCode ?? '';
  let addressLocation = item?.cityName ?? '-';
  let profilePic = item?.profilePic ?? '';
  let customerGroups = item?.customerGroups ?? [];
  let phone = item.phone ?? '';
  console.log('customerGroups', customerGroups, customerGroups.length);
  const getStatus = (status) => {
    switch (status) {
      case 'N':
        return 'Not Invited';
      case 'P':
        return 'Not Invited';
      default:
        return '';
    }
  };

  let footerStyle =
    customerGroups?.length && phone
      ? styles.footerView
      : styles.footerGroupView;

  const status = getStatus(item.status);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.iconStyle}
        onPress={() => {
          onClickActions(item);
        }}
      >
        <Icon
          name="ellipsis-vertical-sharp"
          type="ionicon"
          size={30}
          color={colors.white}
        />
      </TouchableOpacity>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Text
          onPress={() => linkTo(`/admin/invites/addcustomers?id=${item?.id}`)}
        >
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={companyName}
            source={profilePic}
            title={imageTitle(companyName, 1)}
          />
        </Text>

        <Text
          numberOfLines={3}
          onPress={() => linkTo(`/admin/invites/addcustomers?id=${item?.id}`)}
          style={[styles.title, fonts.regular, { color: colors.white }]}
        >
          {companyName}
        </Text>
      </View>
      <Text numberOfLines={1} style={[styles.subTitle, fonts.condensedRegular]}>
        {addressLocation}
      </Text>
      <Text style={[styles.phoneText, fonts.condensedSemiBold]}>{phone}</Text>
      {customerGroups.length ? (
        <View style={styles.boxContainer}>
          <Text
            style={[
              fonts.condensedRegular,
              fontSize.p1,
              { color: colors.white },
            ]}
          >
            Group
          </Text>
          <Text
            style={[
              fonts.condensedRegular,
              fontSize.p1,
              { color: colors.white, paddingHorizontal: 4, paddingTop: 5 },
            ]}
          >
            •
          </Text>
          <Text
            style={[
              fonts.condensedSemiBold,
              fontSize.p1,
              { color: colors.white },
            ]}
          >
            {customerGroups[0].name}
          </Text>
          {customerGroups?.length > 1 && (
            <Text
              style={[
                fonts.condensedSemiBold,
                fontSize.p1,
                { color: colors.white },
              ]}
            >
              {' '}
              + {customerGroups.length - 1} more
            </Text>
          )}
        </View>
      ) : null}
      <View
        style={[
          footerStyle,
          {
            justifyContent: status ? 'space-between' : 'center',
          },
        ]}
      >
        <Text
          numberOfLines={1}
          style={[
            fontSize.p0,
            fonts.condensedRegular,
            { color: colors.white, width: '65%' },
          ]}
        >
          {customerCode && `${customerCode}`}
        </Text>
        <Text
          style={[fontSize.p0, fonts.condensedRegular, { color: '#e85b49' }]}
        >
          {status}
        </Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    backgroundColor: '#24252f',
    width: '190rem',
    minHeight: '221rem',
    borderRadius: '3rem',
    paddingVertical: '12rem',
    marginVertical: '8rem',
    marginHorizontal: '6rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconStyle: {
    position: 'absolute',
    right: '-6rem',
    top: '4rem',
  },
  imageStyle: {
    width: '38rem',
    height: '38rem',
    borderRadius: '19rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    textAlign: 'center',
    fontSize: '19rem',
    paddingHorizontal: '25rem',
    paddingTop: '5rem',
  },
  subTitle: {
    fontSize: '10rem',
    paddingHorizontal: '25rem',
    color: '#9295a5',
    lineHeight: '13rem',
    textAlign: 'center',
  },
  phoneText: {
    fontSize: '10rem',
    paddingHorizontal: '25rem',
    color: '#ffffff',
    lineHeight: '13rem',
    textAlign: 'center',
    marginBottom: '20rem',
  },
  boxContainer: {
    backgroundColor: '#21222b',
    // width: '166rem',
    paddingHorizontal: '8rem',
    flexWrap: 'wrap',
    borderRadius: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    margin: '12rem',
    paddingVertical: '3rem',
  },
  footerView: {
    flexDirection: 'row',
    paddingHorizontal: '6rem',
    alignItems: 'center',
    width: '100%',
  },
  footerGroupView: {
    bottom: 5,
    left: 0,
    right: 0,
    position: 'absolute',
    flexDirection: 'row',
    paddingHorizontal: '6rem',
    alignItems: 'center',
  },
});

export default CustomerListItem;
