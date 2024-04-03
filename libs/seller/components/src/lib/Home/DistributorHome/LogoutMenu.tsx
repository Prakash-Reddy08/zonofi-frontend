import {
  clearWorkspaceData,
  dispatch,
  getIsLoggedInOnBehalf,
  getUserData,
  getWorkspace,
  logOut,
  switchUserDataToSupperUserData,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLogoutMutation,
  updateUserProfile,
  useTrackEventMutation,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import {
  HoverablePopUp,
  SUPPORT_USER_ROUTES,
  Tag,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { Divider } from 'react-native-paper';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { AccountIcon } from '../../Icons';

interface Props {
  showBorder?: boolean;
  isHome?: boolean;
  toggleKeyboardShortcutsModal?: () => void;
}

export const LogoutMenu: React.FC<Props> = ({
  showBorder = false,
  isHome,
  toggleKeyboardShortcutsModal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;
  const navigate = useNavigate();

  const user = useAppSelector(getUserData);
  const workspace = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  const [logout] = useLogoutMutation();
  const [trackEventAPI] = useTrackEventMutation();

  const fetchProfile = () => {
    getProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: workspace.id,
      workspaceId: workspace.id,
      documentType: 'customer',
    });
  };

  useEffect(() => {
    if (!['support', 'super-admin'].includes(loggedInUserType)) {
      fetchProfile();
    }
  }, []);

  useEffect(() => {
    if (profileResponse?.isSuccess && !_.isEmpty(profileResponse?.data)) {
      dispatch(updateUserProfile(profileResponse?.data[0]?.url));
    }
  }, [profileResponse]);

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
  const widthAndHeightValue = isHome ? 40 : 32;
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  return (
    <span
    // style={{ padding: isHome ? 0 : 8 }}
    >
      <HoverablePopUp
        icon={(highlight) =>
          !_.isEmpty(profileResponse?.data) ? (
            <Image
              source={{
                uri: profileResponse?.data[0]?.url,
                height: 24,
                width: 24,
              }}
              style={[
                styles.icon,
                {
                  width: widthAndHeightValue,
                  height: widthAndHeightValue,
                  padding: isHome ? 0 : 8,
                  borderWidth: 0,
                  borderRadius: 8,
                  marginHorizontal: isHome ? 0 : 8,
                },
              ]}
            />
          ) : (
            <View
              style={[
                showBorder && styles.icon,
                {
                  width: 40,
                  height: 40,
                  backgroundColor: highlight
                    ? theme.filterButton.selected.backgroundColor
                    : theme.primary,
                  borderColor: highlight
                    ? theme.filterButton.selected.borderColor
                    : theme.horizontalLine.primary,
                  borderRadius: 8,
                  alignItems: 'center',
                  display: 'flex',
                  paddingTop: 4,
                  // padding: isHome ? 0 : 8,
                },
              ]}
            >
              <AccountIcon
                height={24}
                width={24}
                activeColor={highlight ? theme.secondary : '#808285'}
              />
            </View>
          )
        }
        maxWidth={250}
        onHoverContent={
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 2,
            }}
          >
            <Text
              style={[
                theme.fontConfig.regular,
                { color: theme.text.primary, fontSize: 14 },
              ]}
            >
              Profile
            </Text>
          </View>
        }
        onClickContent={
          <>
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
            {loggedInUserType === 'distributor' && (
              <Item
                icon={
                  <Image
                    source={{
                      uri: Z_SVGS.Accessibility,
                      height: 14,
                      width: 14,
                    }}
                    style={{ marginRight: 5 }}
                  />
                }
                text={'Accessibility'}
                onPress={() => toggleKeyboardShortcutsModal()}
              />
            )}
            {/* <Item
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
            /> */}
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
                if (!isLoggedInOnBehalf) {
                  dispatch(
                    trackEventAPI({ eventType: TrackEventType.LOG_OUT })
                  );
                  logout();
                  dispatch(logOut());

                  navigate('/login');
                } else {
                  dispatch(clearWorkspaceData());
                  dispatch(switchUserDataToSupperUserData());
                  navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
                }
              }}
            />
          </>
        }
      />
    </span>
  );
};

const styles = StyleSheet.create({
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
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
