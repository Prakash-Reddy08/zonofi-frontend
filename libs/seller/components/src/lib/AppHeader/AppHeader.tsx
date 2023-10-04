import React, { useState, useContext, useEffect } from 'react';
import { TouchableOpacity, View, Text, Image, Linking } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useTheme } from 'react-native-paper';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  getLinkedWorkspaces,
  updateChannelNavigation,
  updateSearchActive,
  updatePaginationKey,
  clearAppliedFilter,
  getPrincipalWorkspaceDetails,
  useLazyListCartQuery,
  updateHomePageLastRefreshedDateTime,
  getWorkspace,
  getEvents,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  CUSTOMER_COMMERCE_APP_ROUTES,
  colors,
  PRINCIPAL_COMMERCE_APP_ROUTES,
  CustomPopUp,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { CartButton, Z_SVGS } from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import moment from 'moment';
import { SVGS } from '../Assets';
import { FeedDrawer } from '../Home/DistributorHome/FeedDrawer';
import { LogoutMenu } from '../Home/DistributorHome/LogoutMenu';
import { HelpIcon, NotificationActiveIcon, NotificationIcon } from '../Icons';
import { Hoverable } from 'react-native-web-hover';

const sidebarKeyDisplayTextMap = {
  principals: '',
  sales: 'Sales Account',
  settings: 'Platform Settings',
  reports: 'Reports',
};

const renderHeaderTitle = (
  selectedSidebarKey,
  loggedInUserType,
  theme,
  selectedPrincipalName,
  workspace
) => {
  let displayText =
    selectedSidebarKey === 'principals'
      ? selectedPrincipalName
      : sidebarKeyDisplayTextMap[selectedSidebarKey];
  if (loggedInUserType !== 'distributor' && selectedSidebarKey === 'sales') {
    displayText = workspace;
  }
  return (
    <Text
      style={[
        styles.heading,
        {
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          color: theme.text.primary,
          fontSize: 20,
        },
      ]}
    >
      {displayText}
    </Text>
  );
};

const handleCopy = async (text: string) => {
  Clipboard.setString(text);
};

export const AppHeader = ({ selectedSidebarKey }) => {
  const theme1 = useTheme() as any;
  const { fonts, fontSize } = theme1;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const navigate = useNavigate();
  const location = useLocation();

  const [show, setShow] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const workspace = useAppSelector(getWorkspace);
  const [isOpen, setIsOpen] = useState(false);
  const events = useAppSelector(getEvents);
  const [active, setActive] = useState(true);

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedPrincipalName = principalWorkspaceDetails.spaceName;
  const [fetch, response] = useLazyListCartQuery();
  const connectedPOD = useGetConnectedPOD();

  useEffect(() => {
    if (!_.isEmpty(principalWorkspaceDetails?.inviteId)) {
      fetch({
        workspaceId: principalWorkspaceDetails.sellerId,
        body: {
          customerId: principalWorkspaceDetails.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    dispatch(updateChannelNavigation(''));
  }, []);

  const clearAllFilters = () => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
    dispatch(updatePaginationKey(20));
    dispatch(clearAppliedFilter());
  };
  const loggedInUserType = useGetLoggedInUserType();

  const onOpenFeed = () => {
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
    setIsOpen(true);
  };

  const getTextColor = (hovered, theme, colors) =>
    hovered
      ? theme.enableEdit
        ? colors.white.color
        : colors.steelBlue.color
      : theme.text.primary;

  const ImageContainer = () => {
    return (
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          backgroundColor: 'lightgray', // You can set a background color here
          alignItems: 'center', // Vertically align the content
          justifyContent: 'center', // Horizontally align the content
        }}
      >
        <Image
          source={{
            uri: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
          }} // Replace with your image URL
          style={{ width: 24, height: 24 }} // Adjust the width and height of the image as needed
        />
      </View>
    );
  };

  const profilePopup = () => {
    return (
      <Popup
        arrow={false}
        position="bottom left"
        trigger={ImageContainer}
        offsetX={68}
        offsetY={-54}
        on={['hover']}
        closeOnDocumentClick
      >
        {profilePopup}
      </Popup>
    );
  };

  const renderCopy = (text) => (
    <TouchableOpacity
      onPress={() => handleCopy(text)}
      style={{ height: 20, width: 20, marginLeft: 5, marginTop: 5 }}
    >
      <Image source={{ uri: Z_SVGS.Copy }} style={styles.iconStyles} />
    </TouchableOpacity>
  );

  const renderHeaderRight = () => {
    return (
      <View
        style={{
          ...styles.flexRow,
          ...styles.gap10,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        <TouchableOpacity>
          <Hoverable>
            {({ hovered }) => (
              <View style={{ flexDirection: 'column' }}>
                <CustomPopUp
                  icon={
                    <View
                      style={{
                        backgroundColor:
                          hovered || !active
                            ? theme.filterButton.selected.backgroundColor
                            : theme.filterButton.unselected.backgroundColor,
                        borderColor:
                          hovered || !active
                            ? theme.filterButton.selected.borderColor
                            : theme.filterButton.unselected.borderColor,
                        borderWidth: 1,
                        borderStyle: 'solid',
                        borderRadius: 8,
                        padding: 2,
                        marginRight: 10,
                      }}
                    >
                      <HelpIcon
                        activeColor={hovered || !active ? '#4481B4' : '#808285'}
                      />
                    </View>
                  }
                  onOpen={() => setActive(false)}
                  onClose={() => setActive(true)}
                  event="click"
                  arrow={false}
                  position={'bottom right'}
                  content={
                    <View
                      style={{
                        backgroundColor: theme?.menu?.background,
                        borderRadius: 6,
                        elevation: 3,
                        shadowColor: '#00000029',
                        shadowOffset: {
                          width: 0,
                          height: 3,
                        },
                        shadowOpacity: 0.6,
                        shadowRadius: 6,
                        padding: 16,
                        flexDirection: 'column',
                      }}
                    >
                      <Text
                        style={{
                          color: theme.text.primary,
                          fontSize: 16,
                          fontFamily: theme.fontConfig.semiBold.fontFamily,
                        }}
                      >
                        Contact us:
                      </Text>
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                      >
                        <Text
                          style={{
                            color: theme.text.primary,
                            fontSize: 14,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            marginRight: 4,
                          }}
                        >
                          Email:
                        </Text>
                        <TouchableOpacity
                          onPress={() =>
                            Linking.openURL(
                              'support.pharmconnect@pharmarack.com'
                            )
                          }
                        >
                          <Text
                            style={{
                              color: theme.table.underline,
                              fontSize: 14,
                              textDecorationLine: 'underline',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              textDecorationColor: theme.table.underline,
                            }}
                          >
                            support.pharmconnect@pharmarack.com
                          </Text>
                        </TouchableOpacity>
                        {renderCopy('support.pharmconnect@pharmarack.com')}
                      </View>
                      <View
                        style={{ flexDirection: 'row', alignItems: 'center' }}
                      >
                        <Text
                          style={{
                            color: theme.text.primary,
                            fontSize: 14,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                            marginRight: 4,
                          }}
                        >
                          Phone:
                        </Text>
                        <TouchableOpacity>
                          <Text
                            style={{
                              color: theme.table.underline,
                              fontSize: 14,
                              textDecorationLine: 'underline',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                              textDecorationColor: theme.table.underline,
                            }}
                          >
                            020-67660000
                          </Text>
                        </TouchableOpacity>
                        {renderCopy('020-67660000')}
                      </View>
                    </View>
                  }
                />
                {hovered && active && (
                  <Text
                    style={[
                      styles.toolTip,
                      {
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        backgroundColor: theme?.menu?.background,
                      },
                    ]}
                  >
                    Help
                  </Text>
                )}
              </View>
            )}
          </Hoverable>
        </TouchableOpacity>

        <TouchableOpacity style={styles.bellIcon} onPress={onOpenFeed}>
          <Hoverable>
            {({ hovered }) => (
              <View style={{flexDirection: 'column', height: 'auto'}}>
                <View
                  style={{
                    backgroundColor:
                      hovered || isOpen
                        ? theme.filterButton.selected.backgroundColor
                        : theme.filterButton.unselected.backgroundColor,
                    borderColor:
                      hovered || isOpen
                        ? theme.filterButton.selected.borderColor
                        : theme.filterButton.unselected.borderColor,
                    borderWidth: 1,
                    borderStyle: 'solid',
                    borderRadius: 8,
                    padding: 2,
                  }}
                >
                  {events?.length > 0 ? (
                    <NotificationActiveIcon
                      activeColor={hovered || isOpen ? '#4481B4' : '#808285'}
                    />
                  ) : (
                    <NotificationIcon
                      activeColor={hovered || isOpen ? '#4481B4' : '#808285'}
                    />
                  )}
                </View>
                {hovered && (
                  <Text
                    style={[
                      styles.toolTip,
                      {
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        backgroundColor: theme?.menu?.background,
                        left: -5
                      },
                    ]}
                  >
                    Feeds
                  </Text>
                )}
              </View>
            )}
          </Hoverable>
        </TouchableOpacity>
        {loggedInUserType === 'principal' && (
          <Popup
            trigger={
              <View style={styles.bellIcon}>
                <Icon
                  type={'entypo'}
                  name={'dots-three-vertical'}
                  color={'#9295A5'}
                  size={24}
                />
              </View>
            }
            on={['click']}
            position={['bottom center', 'top center']}
            closeOnDocumentClick
            arrowStyle={{ color: theme.highlight.secondary }}
            closeOnEscape
          >
            <View
              style={{
                backgroundColor: theme.highlight.secondary,
                paddingHorizontal: 20,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS);
                  //@ts-ignore
                  ref.current && ref?.current?.close();
                }}
              >
                <Text
                  style={{
                    color: theme.text.primary,
                    fontSize: 14,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  Settings
                </Text>
              </TouchableOpacity>
            </View>
          </Popup>
        )}
        <LogoutMenu isHeader />

        {/* {profilePopup()} */}
      </View>
    );
  };

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
      // style={{ zIndex: 999 }}
    >
      <View
        style={[
          {
            flexDirection: 'row',
            borderRadius: 4,
            margin: 8,
            marginBottom: 0,
            paddingHorizontal: 12,
            paddingVertical: 8,
            alignItems: 'center',
            justifyContent: 'space-between',
          },
          { backgroundColor: theme.header.primary },
        ]}
      >
        <View style={[{ flexDirection: 'row' }]}>
          {renderHeaderTitle(
            selectedSidebarKey,
            loggedInUserType,
            theme,
            selectedPrincipalName,
            workspace.spaceName
          )}
        </View>
        

        <View style={{ display: 'flex', flexDirection: 'row' }}>
          {renderHeaderRight()}
          {loggedInUserType !== 'principal' && (
            <View
              style={{
                width: 1,
                height: 32,
                marginHorizontal: 20,
                alignSelf: 'center',
                backgroundColor: theme.filter.divider,
              }}
            />
          )}

          {loggedInUserType !== 'principal' && (
            <View style={{ marginTop: 2 }}>
              <CartButton
                navigateToUploadOrderFilePath={() =>
                  navigate(
                    CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.method(
                      selectedPrincipalName
                    )
                  )
                }
                navigateToSearchAndOrderPath={() =>
                  navigate(
                    CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
                      selectedPrincipalName
                    )
                  )
                }
                summary={response?.data?.summary}
                isLoading={response?.isFetching}
              />
            </View>
          )}
        </View>
      </View>
      <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  animatedMainView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 0,
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginLeft: '15rem',
  },
  tab: {
    color: '#909195',
    textTransform: 'capitalize',
    // paddingBottom: 6,
  },
  selectedTab: {
    // color: '#E85B49',
    // color: '#909195',
    // textTransform: 'capitalize',
    // paddingBottom: 6,
  },
  selectedTabHighlighter: {
    height: 3,
    backgroundColor: '#F39C26',
    borderRadius: 3,
  },
  mainView: {
    flexDirection: 'row',
    // backgroundColor: '#2D2F39',
    // justifyContent: 'space-between',
    // alignItems: 'center',
    // height: '7vh',
    // // borderRadius: 10,
    borderRadius: 4,
    margin: 8,
    // width: '99%',
  },
  leftView: { flexDirection: 'row', padding: 20, alignItems: 'center' },
  headerLeftText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.55),
    marginLeft: 15,
  },
  rightView: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '35%',
  },
  rightViewMarginRightDateRange: {
    marginRight: '3%',
  },
  rightViewMarginRight: {
    marginRight: '-1%',
  },
  searchIconTouchable: {
    width: '10%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateRangePickerView: {
    height: '56%',
  },
  dateRangePickerViewDateRange: {
    width: '58%',
  },
  dateRangePickerViewDateOther: {
    width: '30%',
  },
  recordPaymentPresseble: {
    width: '35%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '1%',
  },
  recordPaymentLinearGradient: {
    marginLeft: '2%',
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '55%',
    alignItems: 'center',
  },
  buttonStyle: {
    borderRadius: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  recordPaymentText: {
    fontSize: RFPercentage(1),
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  moreVertIcon: {
    width: '10%',
    height: '55%',
    marginLeft: '0.5rem',
    marginRight: '1.2rem',
  },
  searchButton: {
    height: 18,
    width: 18,
    marginRight: 10,
  },
  searchBarView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputView: {
    width: '12vw',
    borderColor: '#292933',
    borderWidth: 3,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginRight: '1vw',
  },
  searchBarActionView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  searchBarGo: {
    color: '#a1a3b4',
    fontSize: 12,
    letterSpacing: 1.2,
    paddingRight: 10,
  },
  bellIcon: {
    marginRight: 12,
  },
  toolTip: {
    color: '#808285',
    fontSize: 14,
    position: 'absolute',
    top: 40,
    zInedx: 4200,
    left: -3,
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
  },
  iconStyles: {
    width: 13,
    height: 16,
  },
});
