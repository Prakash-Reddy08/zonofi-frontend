import {
  dispatch,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { CustomPopUp, Tag, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { AccountIcon } from '../../Icons';

export const LogoutMenu: React.FC<any> = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;
  const [active, setActive] = useState(true);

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

  const Item = ({ icon, text, onPress }) => (
    <Hoverable>
      {({ hovered }) => (
        <TouchableOpacity
          style={[
            styles.item,
            { backgroundColor: getBackgroundColor(hovered, theme) },
          ]}
          onPress={onPress}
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
    <TouchableOpacity >
      <Hoverable>
        {({ hovered }) => (
          <View style={{ flexDirection: 'column' }}>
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
                      props.showBorder && {
                        ...styles.icon,
                        backgroundColor: theme.primary,
                        borderColor: props.isHeader
                          ? theme.horizontalLine.primary
                          : theme.horizontalLine.primary,
                      },
                      {
                        backgroundColor: hovered || !active
                          ? theme.filterButton.selected.backgroundColor
                          : theme.filterButton.unselected.backgroundColor,
                        borderColor: hovered || !active
                          ? theme.filterButton.selected.borderColor
                          : theme.filterButton.unselected.borderColor,
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 8,
                        padding: 2
                      },
                    ]}
                  >
                    <AccountIcon
                      height={32}
                      width={32}
                      activeColor={hovered || !active ? '#4481B4' : '#808285'}
                    />
                  </View>
                )
              }
              onOpen={() => setActive(false)}
              onClose={() => setActive(true)}
              event="click"
              arrow={false}
              position={'bottom right'}
              content={
                <View
                  style={{ backgroundColor: theme?.menu?.background, borderRadius: 6 }}
                >
                  <View style={styles.container}>
                    <Text
                      style={[
                        theme.fontConfig.bold,
                        {
                          fontSize: 16,
                          color: theme.text.primary,
                          lineHeight: 21,
                        },
                      ]}
                    >
                      {_.startCase(
                        _.camelCase(user?.firstName || workspace?.spaceName)
                      )}
                    </Text>
                    <Text
                      style={[
                        theme.fontConfig.regular,
                        {
                          fontSize: 12,
                          color: theme.text.primary,
                          lineHeight: 16,
                        },
                      ]}
                    >
                      {`+${user?.mobile?.slice(1, 3)} ${user?.mobile?.slice(
                        3
                      )}`}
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
                          user?.workspaceRoles?.length > 1 &&
                          loggedInUserType === 'cfa'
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
                    onPress={toggleTheme}
                  />
                  <Item
                    icon={
                      <Image
                        source={{
                          uri: Z_SVGS.LogoutCircle,
                          height: 16,
                          width: 16,
                        }}
                        style={{ marginRight: 5 }}
                      />
                    }
                    text={'Logout'}
                    onPress={() => {
                      dispatch(logOut());
                      navigate('/login');
                    }}
                  />
                </View>
              }
            />
            {hovered && active && (
              <Text
                style={{
                  color: '#808285',
                  fontSize: 14,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  position: 'absolute',
                  backgroundColor: theme?.menu?.background,
                  top: 40,
                  left: -8,
                  padding: 8,
                  borderRadius: 1,
                  elevation: 3,
                  shadowColor: '#00000029',
                  shadowOffset: {
                    width: 0,
                    height: 3,
                  },
                  shadowOpacity: 0.6,
                  shadowRadius: 6,
                  zIndex: 420000,
                }}
              >
                Profile
              </Text>
            )}
          </View>
        )}
      </Hoverable>
    </TouchableOpacity>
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
