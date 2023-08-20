import React, { useContext, useState, useRef } from 'react';
import {
  useLazyGetRolesAndPermissionsQuery,
  useLazyGetRoleByIDsQuery,
  MemberRole,
} from '@zonofi/seller-rtk-store';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { ThemeContext, Button, fontConfig, colors } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../Assets';

interface RolesAndAccessProps {
  roleId: string;
}

export const RolesAndAccess: React.FC<RolesAndAccessProps> = ({ roleId }) => {
  const [getRolesAndPermisions, RolesAndPermisionsResponse] =
    useLazyGetRolesAndPermissionsQuery();
  const [getRoles, rolesResponse] = useLazyGetRoleByIDsQuery();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [filteredAccessList, setFilteredAccessList] = useState<MemberRole[]>(
    []
  );
  const inputRef = useRef(null) as any;
  const [searchInput, setSearchInput] = useState('');

  const accessList =
    filteredAccessList?.length > 0
      ? filteredAccessList
      : rolesResponse?.data?.length > 0
      ? rolesResponse?.data[0].permissions
      : [];

  const handleKeyDown = () => {};

  React.useEffect(() => {
    getRoles({ roleIds: roleId });
    getRolesAndPermisions({
      includePermissions: true,
    });
  }, []);

  React.useEffect(() => {
    if (rolesResponse?.data?.length > 0) {
      const filteredList = rolesResponse?.data[0].permissions?.filter((x) =>
        x.code
          .toLowerCase()
          .includes(searchInput?.toLowerCase().replace(' ', ''))
      );
      if (filteredList?.length > 0) {
        setFilteredAccessList(filteredList);
      }
    }
  }, [searchInput]);

  const fullAccess =
    rolesResponse?.data?.length > 0
      ? rolesResponse?.data[0].permissions?.length
      : 0;
  const readAccess =
    rolesResponse?.data?.length > 0
      ? rolesResponse?.data[0].permissions?.filter((x) =>
          x?.slug?.includes('read')
        )?.length
      : 0;
  const writeAccess =
    rolesResponse?.data?.length > 0
      ? rolesResponse?.data[0].permissions?.filter((x) =>
          x?.slug?.includes('write')
        )?.length
      : 0;
  const renderPermissionItem = (item: MemberRole) => {
    const readAccess = item?.slug?.includes('read');
    const writeAccess = item?.slug?.includes('write');
    return (
      <View style={styles.item}>
        <View style={styles.flexColumn}>
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              },
            ]}
          >
            {item.code}
          </Text>
          <Text
            style={{
              color: theme.enableEdit ? theme.text.primary : '#808285',
              fontSize: 12,
              marginTop: 2,
            }}
          >
            {item.title}
          </Text>
        </View>
        <View style={styles.container3}>
          <View style={[styles.flexRow, { width: 60 }]}>
            <Image
              source={{
                uri: readAccess ? SVGS.CheckBoxBlueSVG : SVGS.ChechBoxGreySVG,
              }}
              style={styles.checkBox}
            />
            <Text
              style={{
                color: theme.enableEdit ? theme.text.primary : '#808285',
                fontSize: 15,
                marginTop: 2,
              }}
            >
              Read
            </Text>
          </View>
          <View style={[styles.flexRow, { width: 60 }]}>
            <Image
              source={{
                uri: writeAccess ? SVGS.CheckBoxBlueSVG : SVGS.ChechBoxGreySVG,
              }}
              style={styles.checkBox}
            />
            <Text
              style={{
                color: theme.enableEdit ? theme.text.primary : '#808285',
                fontSize: 15,
                marginTop: 2,
              }}
            >
              Write
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={[styles.searchContainer]}>
        <Icon
          type={'feather'}
          name={'search'}
          size={20}
          style={{ marginRight: 10 }}
          color={colors.gray.primary}
        />
        <TextInput
          style={{
            width: '90%',
            fontSize: 14,
            color: theme.text.primary,
            ...theme.fontConfig.semiBold,
          }}
          onKeyPress={(e) => e.nativeEvent.key === 'Enter' && handleKeyDown()}
          onChangeText={(text) => setSearchInput(text)}
          ref={inputRef}
          placeholder={'Search by role name'}
          placeholderTextColor={
            theme.enableEdit ? theme.input.placeHolder : '#BFC0C2'
          }
        />
      </View>
      <Text
        style={[
          {
            fontSize: 16,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        Functional Access
      </Text>
      <Text
        style={{
          color: theme.enableEdit ? theme.text.primary : '#808285',
          fontSize: 12,
          marginTop: 2,
        }}
      >
        {`${fullAccess} Full Access | ${readAccess} Read Access | ${writeAccess} Write Access`}
      </Text>
      <ScrollView
        showsHorizontalScrollIndicator={true}
        keyboardShouldPersistTaps="always"
        contentContainerStyle={[styles.container2]}
        scrollEnabled={true}
      >
        {rolesResponse?.data?.length > 0 &&
          accessList?.map((item: MemberRole) =>
            renderPermissionItem(item)
          )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '83.5%',
    width: '100%',
    padding: 20,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  container2: {
    flexDirection: 'column',
    height: '100%',
    width: '100%',
  },
  container3: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '32%',
    justifyContent: 'space-between',
    marginRight: 3,
  },
  flexRow: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  searchContainer: {
    borderWidth: 1,
    borderColor: '#C9CCD680',
    flexDirection: 'row',
    borderRadius: 6,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: 38,
    marginRight: 20,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minWidth: 430,
    width: '100%',
    height: 42,
    marginTop: 6,
  },
  checkBox: {
    height: 16,
    width: 16,
    marginRight: 8,
  },
});
