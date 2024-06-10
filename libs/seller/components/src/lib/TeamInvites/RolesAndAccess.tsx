import React, { useContext, useState, useRef } from 'react';
import {
  getWorkspace,
  Permission,
  useAppSelector,
  useGetRoleByIDsMutation,
} from '@zonofi/seller-rtk-store';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import {
  Environment,
  SHARED_SVGS,
  ThemeContext,
  colors,
  textInputValidate,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../Assets';
import { getConfigValue } from '@zonofi/common';

interface RolesAndAccessProps {
  roleIds: string[];
}

export const RolesAndAccess: React.FC<RolesAndAccessProps> = ({ roleIds }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspace = useAppSelector(getWorkspace);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [filteredAccessList, setFilteredAccessList] = useState<Permission[]>(
    []
  );
  const [getPermissions, permissionsResponse] = useGetRoleByIDsMutation();
  const inputRef = useRef(null) as any;
  const [searchInput, setSearchInput] = useState('');

  const accessList =
    filteredAccessList?.length > 0
      ? filteredAccessList
      : permissionsResponse?.data?.permissions?.length > 0
      ? permissionsResponse?.data?.permissions
      : [];
  React.useEffect(() => {
    if (workspace?.isSeller !== null && workspace?.isBuyer !== null) {
      getPermissions({
        isSeller: workspace?.isSeller,
        isBuyer: workspace?.isBuyer,
        roleIds,
      });
    } else if (workspace?.isSeller !== null) {
      getPermissions({ isSeller: workspace?.isSeller, roleIds });
    } else if (workspace?.isBuyer !== null) {
      getPermissions({ isBuyer: workspace?.isBuyer, roleIds });
    }
  }, []);

  React.useEffect(() => {
    if (permissionsResponse?.data?.permissions?.length > 0) {
      const filteredList = permissionsResponse?.data?.permissions?.filter((x) =>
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
    permissionsResponse?.data?.permissions?.length > 0
      ? permissionsResponse?.data?.permissions?.length
      : 0;
  const readAccess =
    permissionsResponse?.data?.permissions?.length > 0
      ? permissionsResponse?.data?.permissions?.filter(
          (x) => x?.slugs.filter((x) => x.slug.includes('read'))?.length > 0
        )?.length
      : 0;
  const writeAccess =
    permissionsResponse?.data?.permissions?.length > 0
      ? permissionsResponse?.data?.permissions?.filter(
          (x) => x?.slugs.filter((x) => x.slug.includes('write'))?.length > 0
        )?.length
      : 0;
  const renderPermissionItem = (item: Permission) => {
    const readAccess = item?.slugs?.some((x) => x.slug.includes('read'));
    const writeAccess = item?.slugs?.some((x) => x.slug.includes('write'));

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
            {`Grant permission for ${item.code}`}
          </Text>
        </View>
        <View style={styles.container3}>
          <View style={[styles.flexRow, { width: 60 }]}>
            <Image
              source={{
                uri: readAccess
                  ? isPharmConnect
                    ? SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxZonoBlue
                  : SVGS.ChechBoxGreySVG,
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
                uri: writeAccess
                  ? isPharmConnect
                    ? SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxZonoBlue
                  : SVGS.ChechBoxGreySVG,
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
          onChangeText={(text) => {
            if (textInputValidate(text).success) {
              setSearchInput(text);
            } else {
              inputRef?.current?.setNativeProps({ text: searchInput });
            }
          }}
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
        {permissionsResponse?.data?.permissions?.length > 0 &&
          accessList?.map((item: Permission) => renderPermissionItem(item))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
