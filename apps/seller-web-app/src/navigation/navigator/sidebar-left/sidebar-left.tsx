import { AccountIcon, CustomAvatar, SVGS } from '@zonofi/seller-components';
import {
  Workspace,
  clearAllMessageData,
  clearAppliedFilter,
  clearSession,
  clearWorkspaceData,
  closeChatActionDrawer,
  dispatch,
  getEvents,
  getIsLoggedInOnBehalf,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  getWorkspaces,
  logOut,
  removeEvents,
  selectWorkspace,
  switchUserDataToSupperUserData,
  updateCurrentChannel,
  updateHomePageLastRefreshedDateTime,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetDocumentsQuery,
  useLogoutMutation,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import {
  ALL_ROUTES,
  colors,
  CustomSvg,
  Environment,
  imageTitle,
  SHARED_SVGS,
  Strings,
  SUPPORT_USER_ROUTES,
  Tag,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  FunctionComponent,
  MutableRefObject,
  SVGProps,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Image, StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import { sideBarLeft } from './sidebar-left-list/sidebar-left';
import { DtTourSidebarLeftRefs } from '../base-layout/base-layout-new';
import { sideBar } from '../sidebar/sideBar';
import _ from 'lodash';
import {
  ProtectedTouchableOpacity,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';
import './side-bar.scss';
import { FeedDrawer } from 'libs/seller/components/src/lib/Feeds/FeedDrawer';
import moment from 'moment';
import { Popover, Tooltip } from '@mui/material';
import { tooltipClasses } from '@mui/material/Tooltip';

interface SideBarLeftProps {
  tourRefs: DtTourSidebarLeftRefs;
}

interface SideBarButtonProps {
  displayText: string;
  icon: string;
  iconHighlightPaths: string[];
  key: any;
  path?: any;
  dynamicPath?: any;
  dynamicIconHighlightPaths?: any;
  ref?: MutableRefObject<any>;
}

const WorkspaceList = ({ setIsOpen }) => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const [openHelp, setOpenHelp] = useState(true);
  const user = useAppSelector(getUserData);
  const userWorkspace = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const [logout] = useLogoutMutation();
  const [getProfile, profileResponse] = useLazyGetDocumentsQuery();
  const workspaces = useAppSelector(getWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);
  const onOpenFeed = () => {
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
    setIsOpen(true);
  };

  const events = useAppSelector(getEvents);

  const fetchProfile = () => {
    getProfile({
      sequenceNo: '1',
      subType: 'passport_photo',
      entityId: userWorkspace.id,
      workspaceId: userWorkspace.id,
      documentType: 'customer',
    });
  };

  useEffect(() => {
    if (!['support', 'super-admin'].includes(loggedInUserType)) {
      fetchProfile();
    }
  }, []);

  const unreadNotifications = useMemo(
    () => events.some(({ isRead }) => isRead),
    [events]
  );
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const handleTooltipOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const profileOpen = Boolean(profileAnchorEl);
  const handleCopy = async (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const renderCopy = (text) => (
    <div
      onClick={() => handleCopy(text)}
      style={{
        height: '20px',
        width: '20px',
        marginLeft: '5px',
        marginTop: '5px',
        cursor: 'pointer',
      }}
    >
      <Image source={{ uri: Z_SVGS.Copy, width: 13, height: 16 }} />
    </div>
  );

  const IconText = (text, textColor, svgIcon, onClick) => {
    return (
      <div className="side-bar-icon-text" onClick={() => onClick()}>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: textColor,
          }}
        >
          {text}
        </span>
        <img alt="logout" src={svgIcon} width={'20px'} height={'20px'} />
      </div>
    );
  };

  const onLogoutClick = () => {
    if (!isLoggedInOnBehalf) {
      logout();

      dispatch(logOut());

      navigate('/login');
    } else {
      dispatch(clearWorkspaceData());
      dispatch(switchUserDataToSupperUserData());
      navigate(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
    }
  };

  const onProfileClick = () => {
    setProfileAnchorEl(null);
    navigate(ALL_ROUTES['FIRM_DETAILS'].path);
  };

  const onClikDownload = () => {
    window.open('https://play.google.com/store/apps/details?id=com.zotok&pcampaignid=web_share', '_blank');
  }

  return (
    <div className="side-bar-icons-con">
      <>
        <Tooltip
          slotProps={{
            popper: {
              sx: {
                [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
                  {
                    marginLeft: '0px',
                  },
              },
            },
          }}
          placement="right"
          title="Help"
        >
          <Z_SVGS.Help
            onClick={handleTooltipOpen}
            color="#DCDFE4"
            height={'24px'}
            width={'24px'}
            cursor="pointer"
          />
        </Tooltip>
        <Popover
          id={open ? 'simple-popover' : undefined}
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: 'center',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'center',
            horizontal: 'left',
          }}
          open={open}
          onClose={handlePopoverClose}
          style={{
            top: '8px',
            left: '12px',
          }}
        >
          <div
            className="side-bar-help-icon-con"
            style={{ padding: '12px 14px' }}
          >
            <span
              style={{
                color: theme.text.primary,
                fontSize: '16px',
                ...theme.fontConfig.semiBold,
              }}
            >
              Contact us:
            </span>
            <div
              style={{
                display: 'flex',
                gap: '4px',
                alignItems: 'center',
              }}
            >
              <span
                style={{
                  color: theme.text.primary,
                  fontSize: '14px',
                  ...theme.fontConfig.regular,
                }}
              >
                Email:
              </span>
              <span
                style={{
                  color: theme.text.primary,
                  fontSize: '14px',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  ...theme.fontConfig.regular,
                }}
              >
                {Strings.ZONO_DIGITAL_EMAIL}
              </span>
              {renderCopy(Strings.ZONO_DIGITAL_EMAIL)}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span
                style={{
                  color: theme.text.primary,
                  fontSize: '14px',
                  ...theme.fontConfig.regular,
                }}
              >
                Phone:
              </span>
              <span
                style={{
                  color: theme.text.primary,
                  fontSize: '14px',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  ...theme.fontConfig.regular,
                }}
              >
                {Strings.ZONO_DIGITAL_CONTACT}
              </span>
              {renderCopy(Strings.ZONO_DIGITAL_CONTACT)}
            </div>
          </div>
        </Popover>
      </>
      <Tooltip
        placement="right"
        title="Feeds"
        slotProps={{
          popper: {
            sx: {
              [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
                {
                  marginLeft: '0px',
                },
            },
          },
        }}
      >
        {unreadNotifications ? (
          <img
            onClick={() => onOpenFeed()}
            color="#DCDFE4"
            height={'24px'}
            width={'24px'}
            src={Z_SVGS.UnReadBellIcon}
            style={{ cursor: 'pointer' }}
          />
        ) : (
          <img
            onClick={() => onOpenFeed()}
            src={Z_SVGS.BellIcon}
            height={'24px'}
            width={'24px'}
            style={{ cursor: 'pointer' }}
          />
        )}
      </Tooltip>
      {workspaces?.map((workspace: Workspace, key) => {
        return (
          <TouchableOpacity
            key={key}
            style={{
              justifyContent: 'center',
            }}
            onPress={() => {
              dispatch(selectWorkspace(workspace));
              dispatch(clearSession());
              dispatch(removeEvents());
            }}
            disabled={workspaces.length < 2}
          >
            <CustomAvatar
              style={{
                opacity: workspaceId === workspace.id ? 1 : 0.5,
                width: 24,
                height: 24,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              userName={workspace?.spaceName}
              source={workspace?.profilePic ?? ''}
              skipDownload={true}
              title={imageTitle(workspace?.spaceName, 1)}
              titleStyle={{
                fontSize: 28,
                alignSelf: 'center',
                fontFamily: 'Fira Sans, sans-serif',
                fontWeight: '900',
              }}
            />
          </TouchableOpacity>
        );
      })}
      <Tooltip
        title="Profile"
        slotProps={{
          popper: {
            sx: {
              [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
                {
                  marginLeft: '0px',
                },
            },
          },
        }}
      >
        <>
          <div
            style={{ cursor: 'pointer' }}
            onClick={(e) => setProfileAnchorEl(e.currentTarget)}
          >
            {!_.isEmpty(profileResponse?.data) ? (
              <img
                alt="profilePhoto"
                src={profileResponse?.data[0]?.url}
                width={'24px'}
                height={'24px'}
                style={{ border: '1px solid white', borderRadius: '50%' }}
              />
            ) : (
              <AccountIcon height={24} width={24} activeColor={'#DCDFE4'} />
            )}
          </div>
          <Popover
            id={open ? 'simple-popover' : undefined}
            anchorEl={profileAnchorEl}
            anchorOrigin={{
              vertical: 'center',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'center',
              horizontal: 'left',
            }}
            open={profileOpen}
            onClose={(e) => setProfileAnchorEl(null)}
            style={{
              top: '8px',
              left: '8px',
            }}
          >
            <div className="side-bar-help-icon-con">
              <div className="side-bar-user-icon">
                {!_.isEmpty(profileResponse?.data) && (
                  <img
                    alt="profilePhoto"
                    src={profileResponse?.data[0]?.url}
                    width={'34px'}
                    height={'34px'}
                    style={{
                      border: '1px solid white',
                      borderRadius: '50%',
                    }}
                  />
                )}
                <div className="side-bar-user-info">
                  <span
                    style={{
                      color: '#414854',
                      fontSize: '14px',
                      ...theme.fontConfig.medium,
                    }}
                  >
                    {user?.firstName || userWorkspace?.spaceName}
                  </span>
                  <span
                    style={{
                      color: '#758195',
                      fontSize: '14px',
                      ...theme.fontConfig.regular,
                    }}
                  >
                    {`+${user?.mobile?.slice(1, 3)} ${user?.mobile?.slice(3)}`}
                  </span>
                  <div style={{ width: 'fit-content' }}>
                    <div
                      style={{
                        backgroundColor: '#DFFBEF',
                        borderColor: 'transparent',
                        borderRadius: '4px',
                        padding: '2px 4px',
                      }}
                    >
                      <span
                        style={{
                          ...theme.fontConfig.bold,
                          fontSize: '12px',
                          color: '#249F6C',
                        }}
                      >
                        {user?.workspaceRoles?.length > 1 &&
                        loggedInUserType === 'cfa'
                          ? user?.workspaceRoles[0] === 'adm'
                            ? `Admin/${user.workspaceRoles[1]}`
                            : user.workspaceRoles[1]
                          : user?.workspaceRoles?.length > 0 &&
                            user?.workspaceRoles[0] === 'adm'
                          ? 'ADMIN'
                          : !_.isEmpty(user?.workspaceRoles)
                          ? user?.workspaceRoles[0]
                          : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="side-bar-profile-divider" />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {IconText('Profile', '#091E42', Z_SVGS.Profile, onProfileClick)}
                {IconText(
                  'Download Mobile App',
                  '#091E42',
                  Z_SVGS.DownloadApp,
                  () => onClikDownload()
                )}
              </div>
              <div className="side-bar-profile-divider" />
              {IconText(
                'Logout',
                '#DD360C',
                Z_SVGS.LogoutCircleRed,
                onLogoutClick
              )}
            </div>
          </Popover>
        </>
      </Tooltip>
    </div>
  );
};

export const SideBarLeft: React.FC<SideBarLeftProps> = ({ tourRefs }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSideBarKey = useGetSelectedSidebarKey();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  const [isOpen, setIsOpen] = useState(false);

  const renderAppSideBar = () => {
    const sideBarList = sideBarLeft(loggedInUser, tourRefs, isPharmConnect);

    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable && prop?.dynamicPath) {
        navigate(prop.dynamicPath(selectedPrincipalName));
      } else if (!prop.disable) {
        navigate(prop.path);
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      dispatch(updateCurrentChannel(''));
      dispatch(clearAllMessageData());
      dispatch(closeChatActionDrawer());
    };

    const renderSideBarButton = ({
      displayText,
      icon,
      iconHighlightPaths,
      key,
      path,
      dynamicIconHighlightPaths,
      ref,
    }: SideBarButtonProps) => {
      let isHighlighted = false;
      //@ts-ignore
      if (selectedSideBarKey === 'principals' && key === 'principals') {
        isHighlighted = true;
      }

      if (selectedSideBarKey === 'sales' && key === 'sales') {
        isHighlighted = true;
      }

      if (
        iconHighlightPaths &&
        iconHighlightPaths.includes(location.pathname)
      ) {
        isHighlighted = true;
      }

      if (dynamicIconHighlightPaths) {
        const highlightedPathList = dynamicIconHighlightPaths.map((item) =>
          item(selectedPrincipalName)
        );
        if (highlightedPathList.includes(location.pathname))
          isHighlighted = true;
      }
      if (displayText === '' && location.pathname?.includes('home')) {
        isHighlighted = true;
      }

      const isHome =
        path?.includes('home') && displayText !== 'Principals' && isHighlighted;

      const zonoDigitalButtonStyle: React.CSSProperties = {
        width: '40px',
        background: isHighlighted
          ? 'linear-gradient(26deg, #E83535 0%, #8135E8 52%, #35A7E8 100%)'
          : 'transparent',
        boxShadow: isHighlighted && '0px 3px 6px #00000029',
        borderRadius: isHighlighted && '40px',
        paddingBlock: isHighlighted && 20,
      };

      const pharmConnectButtonStyle: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        width: 48,
        backgroundColor:
          isHighlighted && displayText !== ''
            ? theme.sideBar.background2
            : 'transparent',
        paddingBlock: isHighlighted && displayText !== '' ? 20 : 8,
        borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
      };

      return (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            flex: 1,
          }}
        >
          <div
            style={
              isPharmConnect ? pharmConnectButtonStyle : zonoDigitalButtonStyle
            }
          >
            <View style={{ alignItems: 'center' }} ref={ref}>
              {isHome && isPharmConnect ? (
                <LinearGradient
                  colors={['#f08a00', '#ffc474']}
                  start={{ y: 1.0, x: 0.0 }}
                  end={{ y: 0.0, x: 0.0 }}
                  style={styles.linearGradient}
                >
                  <Image
                    source={{
                      uri: icon,
                    }}
                    style={{
                      alignSelf: 'center',
                      padding: 0,
                      marginBottom: 0,
                      height: 24,
                      width: 24,
                    }}
                  />
                </LinearGradient>
              ) : (
                <View
                  style={{
                    marginTop: displayText === '' ? 8 : 0,
                    marginBottom: displayText === '' ? 3 : 0,
                  }}
                >
                  <Image
                    source={{
                      uri: icon,
                    }}
                    style={{
                      alignSelf: 'center',
                      padding: 3,
                      marginBottom: 5,
                      height: 24,
                      width: 24,
                    }}
                  />
                </View>
              )}

              {isHighlighted && (
                <div
                  style={{
                    color: theme.primary,
                    textAlign: 'center',
                    writingMode: 'vertical-lr',
                    transform: 'rotate(180deg)',
                    ...theme.fontConfig.semiBold,
                  }}
                  id="seller-sidebar-text"
                >
                  {!isPharmConnect && isHome ? 'Home' : displayText}
                </div>
              )}
            </View>
          </div>
        </View>
      );
    };

    const sideBarContainerStyle = isPharmConnect
      ? { marginTop: 8 }
      : {
          marginVertical: 16,
        };

    return sideBarList.map((prop, key) => {
      return (
        <ProtectedTouchableOpacity
          key={key}
          style={sideBarContainerStyle}
          onPress={() => handleSideBarEntityClick(prop)}
          children={renderSideBarButton({
            displayText: prop.displayText,
            icon: prop.icon,
            iconHighlightPaths: prop.iconHighlightPaths,
            key: prop.key,
            path: prop.path,
            dynamicIconHighlightPaths: prop.dynamicIconHighlightPaths,
            ref: prop.tourRef,
          })}
          // permissions={prop.permissions}
        />
      );
    });
  };
  const currentTheme = useContext(ThemeContext);
  const currPath = location.pathname;

  const currentPath = currPath;

  const screensList = sideBar(loggedInUser, 'pharmconnect');

  const renderAppSidebarOld = () => {
    const { theme } = currentTheme;

    let currPath = window.location.pathname;
    if (currPath === '/login' || !!_.isUndefined(currPath)) {
      currPath = 'home';
    }

    const renderSideBarButton = (
      path: string,
      name: string,
      icon: FunctionComponent<SVGProps<SVGSVGElement>>,
      sideHighlightPathKey?: string
    ) => {
      return (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            flex: 1,
          }}
        >
          <View
            style={[
              {
                width: 60,
                backgroundColor:
                  currentPath.includes(path) ||
                  currentPath.includes(sideHighlightPathKey)
                    ? theme.sideBar.foreground
                    : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 8,
              },
            ]}
          >
            <CustomSvg svg={icon} colors={{}} width={24} height={24} />
            <Text
              style={[
                {
                  color: theme.opacity.primary,
                  textAlign: 'center',
                },

                { fontSize: 10, ...theme.fontConfig.bold },
              ]}
            >
              {name}
            </Text>
          </View>
          {currentPath.includes(path) && (
            <View
              style={{
                width: 4,
                backgroundColor: colors.royalOrange.color,
                height: '100%',
              }}
            />
          )}
        </View>
      );
    };

    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable) {
        navigate(prop.path);
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };

    return screensList.map((prop, key) => {
      return (
        <ProtectedTouchableOpacity
          key={key}
          style={{ marginHorizontal: 0, marginTop: 8 }}
          onPress={() => handleSideBarEntityClick(prop)}
          children={renderSideBarButton(
            prop.path,
            prop.name,
            prop.icon,
            prop.sideHighlightPathKey
          )}
          permissions={prop.permissions}
        ></ProtectedTouchableOpacity>
      );
    });
  };

  return (
    <View
      style={[
        ['support', 'super-admin'].includes(loggedInUser)
          ? styles.sideBar2
          : styles.sideBar,
        {
          backgroundColor:
            ['support', 'super-admin'].includes(loggedInUser) && isPharmConnect
              ? theme.sideBar.background2
              : theme.sideBar.background,
          minWidth:
            loggedInUser === 'support' || loggedInUser === 'super-admin'
              ? 65
              : 48,
          maxWidth:
            loggedInUser === 'support' || loggedInUser === 'super-admin'
              ? 65
              : 48,
        },
      ]}
    >
      <ScrollView
        style={{ height: '75%' }}
        showsVerticalScrollIndicator={false}
      >
        {loggedInUser === 'support' || loggedInUser === 'super-admin'
          ? renderAppSidebarOld()
          : renderAppSideBar()}
      </ScrollView>
      {['super-admin', 'support'].includes(loggedInUser) && (
        <img
          src={
            isPharmConnect
              ? SHARED_SVGS.brandLogoWhite
              : SHARED_SVGS.PoweredByZonoNavLogo
          }
          style={{ width: 55 }}
        />
      )}

      {!['super-admin', 'support'].includes(loggedInUser) && (
        <View style={styles.sideBarBottom}>
          <WorkspaceList setIsOpen={setIsOpen} />
        </View>
      )}
      <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    marginLeft: 0,
    flex: 0.07,
    minWidth: 70,
    maxWidth: 70,
  },
  sideBar2: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    marginLeft: 0,
    flex: 0.07,
    minWidth: 70,
    maxWidth: 70,
    paddingTop: 10,
    paddingBottom: 15,
  },
  sideBarBottom: {
    justifyContent: 'flex-end',
    marginBottom: 15,
    alignItems: 'center',
    height: '25%',
  },
  linearGradient: {
    height: 40,
    width: 40,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
