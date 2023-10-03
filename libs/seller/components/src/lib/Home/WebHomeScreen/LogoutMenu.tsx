import {
  dispatch,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomPopUp, Tag, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { Z_SVGS } from '@zonofi/seller-design-system';

export const LogoutMenu: React.FC<any> = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;

  const navigate = useNavigate();

  const user = useAppSelector(getUserData);
  const workspace = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();

  const getBackgroundColor = (hovered, theme) =>
    hovered
      ? theme.enableEdit
        ? theme.input.label
        : '#4481B41F'
      : 'transparent';

  const getTextColor = (hovered, theme) =>
    hovered
      ? theme.enableEdit
        ? colors.white.color
        : colors.steelBlue.color
      : theme.text.primary;

  const Item = ({ icon, text }) => (
    <Hoverable>
      {({ hovered }) => (
        <TouchableOpacity
          style={[
            styles.item,
            { backgroundColor: getBackgroundColor(hovered, theme) },
          ]}
          onPress={() => {
            dispatch(logOut());
            navigate('/login');
          }}
        >
          {icon}
          <Text
            style={[
              theme.fontConfig.regular,
              { fontSize: 14, color: theme.text.primary },
            ]}
          >
            {text}
          </Text>
        </TouchableOpacity>
      )}
    </Hoverable>
  );

  return (
    <CustomPopUp
      icon={
        !_.isEmpty(user.profilePic) ? (
          <Image
            source={{ uri: user.profilePic, height: 40, width: 40 }}
            style={styles.icon}
          />
        ) : (
          <View
            style={[
              styles.icon,
              {
                backgroundColor: theme.primary,
                borderColor: props.isHeader
                  ? theme.horizontalLine.primary
                  : theme.horizontalLine.primary,
              },
            ]}
          >
            <Image source={{ uri: SVGS.User, height: 24, width: 24 }} />
          </View>
        )
      }
      event="click"
      arrow={false}
      position={'bottom right'}
      content={
        <View style={{ backgroundColor: theme.primary }}>
          <View style={styles.container}>
            <Text
              style={[
                theme.fontConfig.bold,
                { fontSize: 16, color: theme.text.primary, lineHeight: 21 },
              ]}
            >
              {_.startCase(
                _.camelCase(user?.firstName || workspace?.spaceName)
              )}
            </Text>
            <Text
              style={[
                theme.fontConfig.regular,
                { fontSize: 12, color: theme.text.primary, lineHeight: 16 },
              ]}
            >
              {`+${user?.mobile?.slice(1, 3)} ${user?.mobile?.slice(3)}`}
            </Text>
            <View style={{ marginTop: 8, width: 'fit-content' }}>
              <Tag
                style={{
                  backgroundColor: '#DFFBEF',
                  text: '#5E9A75',
                  borderColor: 'transparent',
                  borderRadius: 100,
                }}
                label={
                  user?.workspaceRoles?.length > 1 && loggedInUserType === 'cfa'
                    ? user.workspaceRoles[0] === 'adm'
                      ? `Admin/${user.workspaceRoles[1]}`
                      : user.workspaceRoles[1]
                    : user?.workspaceRoles?.length > 0 &&
                      user.workspaceRoles[0] === 'adm'
                    ? 'Admin'
                    : user.workspaceRoles[0]
                }
                variant="small"
                borderless={true}
              />
            </View>
          </View>
          <Divider style={styles.divider} />
          <Item
            icon={
              <Icon
                name={theme.enableEdit ? 'sunny' : 'moon'}
                type="ionicon"
                color={'#808285'}
                size={16}
                style={{ marginRight: 5 }}
              />
            }
            text={theme.enableEdit ? 'Light Theme' : 'Dark Theme'}
          />
          <Item
            icon={
              <Image
                source={{ uri: Z_SVGS.LogoutCircle, height: 16, width: 16 }}
                style={{ marginRight: 5 }}
              />
            }
            text={'Logout'}
          />
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    cursor: 'pointer',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  divider: {
    backgroundColor: '#DFE0E0',
    marginBottom: 5,
    height: 1,
  },
});
