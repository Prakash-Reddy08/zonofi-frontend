import React, { useContext, useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import {
  NavigationContainer,
  getStateFromPath,
  RouteProp,
  useLinkTo,
} from '@react-navigation/native';
import {
  createStackNavigator,
  StackNavigationProp,
} from '@react-navigation/stack';
import {
  SuccessScreen,
  UserDetailsLayout,
  SuccessInviteLayout,
} from '../../screens';
import { useReduxDevToolsExtension } from '@react-navigation/devtools';
import {
  CustomAvatar,
  Tooltip,
  PrincipalIcon,
  ZonoMoneyIcon,
  AcceptTeamInvite,
  SVGS,
  SalesIcon,
} from '@zonofi/seller-components';
import _isEmpty from 'lodash/isEmpty';
import RootModal from '../RootModal';
import {
  NavigationService,
  bugsnagService,
  imageTitle,
  AnalyticsService,
} from '@zonofi/seller-utilities';
import BugsnagPluginReact from '@bugsnag/plugin-react';
import {
  CreateLoginStackNavigator,
  CreateOnBoardingStackNavigator,
  CreateWorkspaceStackNavigator,
  OnboardingNavigator,
  screens,
} from '../stacks';
import moment from 'moment-timezone';
import Icon from 'react-native-easy-icon';
import queryString from 'query-string';
import _ from 'lodash';
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getAllSessionData,
  getAllThreads,
  getAllWorkspaces,
  getChannelsCount,
  getCurrentWorkspaceId,
  getIsAuthenticated,
  getIsInZonoMoney,
  getToken,
  getUser,
  getUserData,
  getWorkspace,
  getWorkspaceCount,
  getWorkspaces,
  removeEvents,
  selectWorkspace,
  unreadMessageCountThread,
  unreadMessegeCountChannel,
  useAppSelector,
  useLazyGetInvoiceListQuery,
  useLazyGetKycDetailsQuery,
  useSendLoginInfoToServerMutation,
  writeSessionData,
} from '@zonofi/seller-rtk-store';
import { getConfigValue, ThemeContext, Environment } from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';

const env = getConfigValue('ENV');

const WorkspaceList = (props) => {
  const { workspaces, workspaceId } = props;
  return (
    <>
      {workspaces?.map((workspace, key) => {
        return (
          <TouchableOpacity
            key={key}
            style={{
              justifyContent: 'center',
              marginTop: 15,
            }}
            onPress={() => {
              dispatch(selectWorkspace(workspace));
              dispatch(clearSession());
              dispatch(removeEvents());
            }}
          >
            <CustomAvatar
              style={{
                opacity: workspaceId === workspace.id ? 1 : 0.5,
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              userName={workspace.spaceName}
              source={workspace?.profilePic ?? ''}
              skipDownload={true}
              title={imageTitle(workspace.spaceName, 1)}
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
    </>
  );
};

const WithLayout = (WrappedComponent) => (props) => {
  const {
    navigation,
    threadCount,
    channelCount,
    isInZonoMoney,
    user,
    linkTo,
    route,
  } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderAddWorkSpaceIcon = () => {
    return (
      <TouchableOpacity
        style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: '#34353e',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: 15,
        }}
        onPress={() => {
          dispatch(
            writeSessionData({
              param: 'isWorkspaceCreationFlowInApp',
              value: true,
            })
          );
          setTimeout(() => {
            navigation.navigate('CreateWorkspace');
          }, 0);
        }}
      >
        <Text
          style={{
            color: '#fff',
            alignSelf: 'center',
            fontSize: 30,
          }}
        >
          +
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <View style={{ flex: 1, flexDirection: 'row' }}>
      <LinearGradient
        style={{ flex: 1 }}
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      >
        <View style={{ flexDirection: 'row', flex: 1 }}>
          <View
            style={{
              flex: 0.07,
              minWidth: 70,
              backgroundColor: theme.secondary,
              justifyContent: 'space-between',
              paddingTop: 20,
              alignItems: 'center',
              borderRadius: 10,
              marginVertical: 8,
              marginLeft: 10,
            }}
          >
            <View>
              {RenderAppSidebar(
                screens,
                navigation,
                threadCount,
                channelCount,
                isInZonoMoney,
                user,
                linkTo,
                route
              )}
            </View>
            <View
              style={{
                // width: 45,
                // backgroundColor: '#fd6159',
                justifyContent: 'center',
                marginBottom: 15,
                // height: 45,
                // borderRadius: 50,
                alignItems: 'center',
              }}
            >
              <Tooltip />
              <WorkspaceList {...props} />
              {env !== Environment.SELLERPROD && renderAddWorkSpaceIcon()}
            </View>
          </View>

          <View style={{ flexGrow: 1, backgroundColor: 'black' }}>
            <WrappedComponent {...props} />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

const Stack = createStackNavigator();

type AppStackParamList = {
  home: undefined;
  channels: undefined;
  appsWebView: undefined;
  invoices: undefined;
  reports: undefined;
  addchannel: undefined;
  teaminvites: undefined;
  invites: undefined;
  imports: undefined;
  ledger: undefined;
};

type AppProps<T extends keyof AppStackParamList> = {
  navigation: StackNavigationProp<AppStackParamList, T>;
  route: RouteProp<AppStackParamList, T>;
};

const AppStack = createStackNavigator<AppStackParamList>();
const AppStackWithLayout = WithLayout(() => {
  return (
    <View
      style={{
        flex: 1,
        minWidth: 200,
      }}
    >
      <AppStack.Navigator
        initialRouteName="home"
        screenOptions={() => {
          return {
            headerShown: false,
          };
        }}
      >
        {getAppStackScreens(screens)}
      </AppStack.Navigator>
      <RootModal />
    </View>
  );
});

export const AppStackNavigator = (props: AppProps<'home'>) => {
  const { navigation, route } = props;
  const linkTo = useLinkTo();
  const channelCount = unreadMessegeCountChannel();
  const threadCount = unreadMessageCountThread();
  const user = getUser();
  const isInZonoMoney = getIsInZonoMoney();
  const workspaces = getAllWorkspaces();
  const workspaceId = getCurrentWorkspaceId();

  useEffect(() => {
    NavigationService.setUpLinkTo(linkTo);
  }, []);

  return (
    <AppStackWithLayout
      threadCount={threadCount}
      navigation={navigation}
      route={route}
      linkTo={linkTo}
      channelCount={channelCount}
      isInZonoMoney={isInZonoMoney}
      user={user}
      workspaces={workspaces}
      workspaceId={workspaceId}
    />
  );
};

const getValidPath = (path: string) => {
  const workSpacesPresentInStore = getWorkspaceCount();
  const user = getUser();
  const sessionData = getAllSessionData();
  const isUserDetailsVisible = !user?.firstName;
  const isTeamInviteScreenVisible = user?.teamInviteId;
  const isLoginScreenVisible = !user?.id;
  const isSuccess = sessionData?.isSuccess ?? false;
  const isWorkspaceCreationFlowInApp =
    sessionData?.isWorkspaceCreationFlowInApp ?? false;

  if (isLoginScreenVisible && path.startsWith('/onboarding')) {
    return path;
  } else if (isLoginScreenVisible) {
    return path;
  } else if (!(workSpacesPresentInStore && !isSuccess)) {
    if (isUserDetailsVisible) {
      path = '/userDetails';
    } else if (!isTeamInviteScreenVisible) {
      if (
        path.startsWith('/workspace/create/location') ||
        path.startsWith('/workspace/create/firm-details')
      ) {
        return path;
      } else if (path.startsWith('/workspace/create/workspace-success')) {
        return path;
      } else {
        path = '/workspace/create/form';
      }
    } else {
      if (path.startsWith('/teaminvite-success')) {
        return path;
      } else {
        path = '/TeamInvite';
      }
    }
  } else if (!path.includes('admin')) {
    if (isWorkspaceCreationFlowInApp) {
      if (
        path.startsWith('/workspace/create/location') ||
        path.startsWith('/workspace/create/firm-details')
      ) {
        return path;
      } else if (path.startsWith('/workspace/create/workspace-success')) {
        return path;
      } else {
        path = '/workspace/create/form';
      }
    }
    path = '/admin';
  }
  return path;
};

const linking = {
  prefixes: ['zono://'], // Todo: YKS - Read documentation
  config: {
    screens: {
      AuthStack: {
        // path: '',
        screens:
          env === Environment.PHARMAQA
            ? {
                onboarding: 'onboarding',
                login: 'login',
                otp: 'otp',
                firmDetails: 'firmDetails',
                addMobile: 'addMobile',
                workspaceSuccess: 'workspaceSuccess',
              }
            : {
              Login: { path: '/login' },
              TermsAndConditions: { path: '/termsAndConditions' },
            },
      },
      CreateWorkspace: env !== Environment.PHARMAQA && {
        path: 'workspace/create',
        screens: {
          Form: {
            path: 'form',
          },
          Location: {
            path: 'location',
          },
          FirmDetails: {
            path: 'firm-details',
          },
          WorkspaceSuccess: {
            path: 'workspace-success',
          },
          // Reports: 'reports',
        },
      },
      OnBoarding: env !== Environment.PHARMAQA && {
        path: '/',
        screens: {
          OnBoarding: {
            path: 'onboarding',
          },
          CreateFirm: {
            path: '/onboarding/createfirm',
          },
          OTPForm: {
            path: '/onboarding/otp',
          },
          SuccessScreen: {
            path: '/onboarding/success',
          },
          TermsAndConditions: { path: '/onboarding/termsAndConditions' },
        },
      },
      CreateWorkspace: env !== Environment.PHARMAQA && {
        path: 'workspace/create',
        screens: {
          Form: {
            path: 'form',
          },
          Location: {
            path: 'location',
          },
          FirmDetails: {
            path: 'firm-details',
          },
          WorkspaceSuccess: {
            path: 'workspace-success',
          },
          // Reports: 'reports',
        },
      },
      OnBoarding: env !== Environment.PHARMAQA && {
        path: '/',
        screens: {
          OnBoarding: {
            path: 'onboarding',
          },
          CreateFirm: {
            path: '/onboarding/createfirm',
          },
          OTPForm: {
            path: '/onboarding/otp',
          },
          SuccessScreen: {
            path: '/onboarding/success',
          },
          TermsAndConditions: { path: '/onboarding/termsAndConditions' },
        },
      },
      // Location: 'location',
      // FirmDetails: 'firm-details',
      TeamInviteSuccess: 'teaminvite-success',
      // WorkspaceSuccess: 'workspace-success',
      App: {
        path: 'admin',
        screens: {
          home: 'home',
          channels: {
            path: 'channels/chat',
            // exact: true,
          },
          details: {
            path: 'channels/chat/details',
          },
          principal: {
            path: 'principal',
            screens: {
              selectPrincipal: {
                path: 'selectPrincipal',
              },
              order: {
                path: 'order',
              },
              schemes: {
                path: 'schemes',
              },
              emptyOrder: {
                path: 'emptyOrder',
              },
              cart: {
                path: 'cart',
              },
              orders: {
                path: 'orders',
              },
              claims: {
                path: 'claims',
              },
              checkBook: {
                path: 'checkBook',
              },
              ledger: {
                path: 'ledger',
                screens: { details: { path: 'details' } },
              },
              products: {
                path: 'products',
              },
            },
          },
          sales: {
            path: 'sales',
            screens: {
              orders: {
                path: 'orders',
              },
              products: {
                path: 'products',
              },
              invoices: {
                path: 'invoices',
              },
              ledgers: {
                path: 'ledgers',
                screens: { details: { path: 'details' } },
              },
              customers: {
                path: 'customers',
                screens: {
                  list: {
                    path: 'list',
                  },
                  profile: {
                    path: 'profile',
                  },
                  ledger: {
                    path: 'ledger',
                  },
                  invoice: {
                    path: 'invoice',
                  },
                  transaction: {
                    path: 'transaction',
                  },
                  accountDetails: {
                    path: 'accountDetails',
                  },
                },
              },
              schemes: {
                path: 'schemes',
              },
              createScheme: {
                path: 'createScheme',
              },
              settings: {
                path: 'settings',
                screens: {
                  cfa: { path: 'cfa' },
                  division: { path: 'division' },
                  configSettings: {
                    path: 'configSettings',
                    screens: {
                      workspace: { path: 'workspace' },
                      divisions: { path: 'divisions' },
                      customersGroups: { path: 'customersGroups' },
                      customers: { path: 'customers' },
                    },
                  },
                },
              },
            },
          },
          app: {
            path: 'channels/chat/app',
          },
          orderApp: {
            path: 'channels/app',
          },
          claimApp: {
            path: 'channels/claimApp',
          },
          reports: 'reports',

          help: 'help',
          invoices: 'invoices',
          ledger: 'ledger',
          threads: {
            path: 'threads/chat',
          },
          threadDetails: {
            path: 'threads/chat/details',
          },

          chequeBookPartyList: {
            path: 'chequebook/chequebookpartylist',
          },
          payments: {
            path: 'payments',
            screens: {
              ekyc: {
                path: 'ekyc',
                screens: {
                  ekycDetails: {
                    path: 'ekycDetails',
                  },
                },
              },
              transactions: {
                path: 'transactions',
              },
              records: {
                path: 'records',
              },
              details: {
                path: 'details',
              },
              getStarted: {
                path: 'getStarted',
              },
              invoices: {
                path: 'invoices',
                screens: {
                  all: {
                    path: 'all',
                  },
                  overDue: {
                    path: 'overDue',
                  },
                  paid: {
                    path: 'paid',
                  },
                  unPaid: {
                    path: 'unPaid',
                  },
                  details: {
                    path: 'details',
                  },
                },
              },
              invoiceHelp: {
                path: 'invoiceHelp',
              },
              dashboard: {
                path: 'dashboard',
              },
              daybook: {
                path: 'daybook',
                screens: {
                  details: {
                    path: 'details',
                  },
                  collection: {
                    path: 'collection',
                  },
                  teamCollection: {
                    path: 'teamCollection',
                  },
                  dueByCustomerReport: {
                    path: 'dueByCustomerReport',
                  },
                  dueByRoute: {
                    path: 'dueByRoute',
                  },
                  collectionSummary: {
                    path: 'teamCollectionSummary',
                  },
                  due: {
                    path: 'due',
                  },
                  deposited: {
                    path: 'deposited',
                  },
                  teamMemberOutstandingSummary: {
                    path: 'teamMemberOutstandingSummary',
                  },
                  customerLedgerSummary: {
                    path: 'customerLedgerSummary',
                  },
                  outstandingByRoute: {
                    path: 'outstandingByRoute',
                  },
                  outstandingByTeamMember: {
                    path: 'outstandingByTeamMember',
                  },
                },
              },

              customers: {
                path: 'customers',
                screens: {
                  list: {
                    path: 'list',
                  },
                  profile: {
                    path: 'profile',
                  },
                  ledger: {
                    path: 'ledger',
                  },
                  invoice: {
                    path: 'invoice',
                  },
                  transaction: {
                    path: 'transaction',
                  },
                  accountDetails: {
                    path: 'accountDetails',
                  },
                },
              },
              settlements: {
                path: 'settlements',
              },
              receivingPayments: {
                path: 'receivingPayments',
              },
              recordReceivingPayments: {
                path: 'recordReceivingPayments',
              },
              receivingPaymentsDetails: {
                path: 'receivingPaymentsDetails',
              },
            },
          },
          chequeBookDetails: {
            path: 'chequeBook/chequeBookDetails',
          },
          addchannel: {
            path: 'addchannel',
          },
          teaminvites: {
            path: 'teaminvites',
            screens: {
              sentTeamInvitesList: {
                path: 'sentTeamInvitesList',
              },
              // addTeams: {
              //   path: 'addTeams',
              // },
            },
          },
          loginOnBehalf: {
            path: 'loginOnBehalf',
          },
          communication: {
            path: 'communication',
          },

          invites: {
            path: 'invites',
            screens: {
              customers: {
                path: 'customers',
              },
              addcustomers: {
                path: 'addcustomers',
              },
              helpCustomer: {
                path: 'helpCustomer',
              },
              addcustomergroups: {
                path: 'addCustomerGroups',
              },
              filtercustomergroups: {
                path: 'filterCustomerGroups',
              },
              selectionhiearachy: {
                path: 'selectionhiearachy',
              },
            },
          },
          hierarchy: {
            path: 'hierarchy',
            screens: {
              create: {
                path: 'create',
              },
              segmentation: {
                path: 'segmentation',
              },
              creategroups: {
                path: 'creategroups',
              },
              group: {
                path: 'group',
              },
              list: {
                path: 'list',
              },
            },
          },
          settings: {
            path: 'settings',
            screens: {
              payment: {
                path: 'payment',
              },
            },
          },
          imports: {
            path: 'imports',
          },
          batchlog: {
            path: '/imports/batchlog',
          },
        },
      },
    },
  },
  getStateFromPath(path, config) {
    // You can perform own checks on the path
    console.log('in get state from path', path, config);
    let redirectPaths = {
      // '/out': '/login',
      '/channels': '/admin/channels',
      '/chat': '/admin/channels/chat',
      '/admin/chat': '/admin/channels/chat',
      '/admin/teaminvites/addTeams': '/admin/teaminvites/sentTeamInvitesList',
    };
    path = redirectPaths[path] ? redirectPaths[path] : path;
    path = getValidPath(path);
    return getStateFromPath(path, config);
  },
};

function Routes() {
  const workspaces = useAppSelector(getWorkspaces);
  const workSpacesPresentInStore = workspaces?.length;
  const isLoginScreenVisible = !useAppSelector(getIsAuthenticated);
  const user = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  const isInZonoMoney = workspaceData.isInZonoMoney;
  const sessionData = getAllSessionData();
  const isSuccess = sessionData?.isSuccess ?? false;
  const isWorkspaceCreationFlowInApp =
    sessionData?.isWorkspaceCreationFlowInApp ?? false;
  const isOnBoarding = sessionData?.session?.isOnBoarding ?? true;
  const isOnBoardingSuccess =
    sessionData?.session?.isOnBoardingSuccess ?? false;
  const channelCount = useAppSelector(getChannelsCount);
  const threadCount = useAppSelector(getAllThreads).length;
  const [sendLoginInfoToServer] = useSendLoginInfoToServerMutation();
  const [getEkycDetails] = useLazyGetKycDetailsQuery();
  const [getInvoicesDataFromServer] = useLazyGetInvoiceListQuery();
  const token = useAppSelector(getToken);
  const navigatorRef = React.useRef();
  const routeNameRef = React.useRef();
  useReduxDevToolsExtension(navigatorRef);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
    if (token) {
      getEkycData();
      getInvoicesData();
    }
  }, [workspaceData?.id]);

  const getEkycData = async () => {
    try {
      const payload: any = {
        workspaceId: workspaceData.id,
        includeStep: true,
      };
      await getEkycDetails(payload);
    } catch (error) {
      // console.log('error');
    }
  };

  const getInvoicesData = async () => {
    try {
      const payload: any = {
        endDate: `${moment().endOf('year').format('YYYY-MM-DD')} 23:59:59`,
        startDate: `${moment().startOf('year').format('YYYY-MM-DD')} 00:00:00`,
        isNoNeedToDispatch: true,
        pageNo: 1,
        pageSize: 1,
        workspaceId: workspaceData.id,
      };
      await getInvoicesDataFromServer(payload);
      // console.log('Response invoice :-', response);
    } catch (error) {
      // console.log('error');
    }
  };

  const setupBugsnag = () => {
    bugsnagService.start({
      apiKey: getConfigValue('BUGSNAG_WEB'),
      plugins: [new BugsnagPluginReact()],
      appVersion: getConfigValue('VERSION_CODE'),
      appType: 'web',
      releaseStage: getConfigValue('ENV'),
      user: {
        id: user?.id ?? null,
        name: user?.firstName ?? null,
        email: user?.email ?? null,
      },
      onError: function (event) {
        if (user?.id) {
          event.setUser(user.id, user.email || '', user.firstName);
        }
      },
    });
  };

  const sendLoginInfo = () => {
    if (user && !_isEmpty(user)) {
      sendLoginInfoToServer({
        mobile: user.mobile,
      });
    }
  };

  const setUpAnalytics = () => {
    AnalyticsService.start(user);
    AnalyticsService.setUser(user);
  };

  useEffect(() => {
    sendLoginInfo();
    setupBugsnag();
    setUpAnalytics();
  }, [user]);

  const isUserDetailsVisible = !user?.firstName;
  const isTeamInviteScreenVisible = user?.teamInviteId;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'black',
      }}
    >
      <NavigationContainer
        //@ts-ignore
        linking={linking}
        ref={navigatorRef}
        onReady={() => {
          routeNameRef.current = NavigationService.getCurrentRoute().name;
        }}
        onStateChange={() => {
          const previousRouteName = routeNameRef.current;
          const currentRouteName = NavigationService.getCurrentRoute().name;
          if (previousRouteName !== currentRouteName) {
            AnalyticsService.pageView({
              pathname: currentRouteName,
              location: window.location,
            });
          }
          // Save the current route name for later comparision
          routeNameRef.current = currentRouteName;
        }}
      >
        <View style={{ flex: 1, width: '100%', height: '100%' }}>
          <Stack.Navigator
            initialRouteName="AuthStack"
            screenOptions={{
              headerShown: false,
              animationEnabled: false,
            }}
          >
            {isLoginScreenVisible ? (
              env === Environment.PHARMAQA ? (
                <Stack.Screen
                  name="AuthStack"
                  component={OnboardingNavigator}
                />
              ) : (
                <>
                  <Stack.Screen
                    name="AuthStack"
                    component={CreateLoginStackNavigator}
                  />
                  {isOnBoarding && (
                    <Stack.Screen
                      name="OnBoarding"
                      component={CreateOnBoardingStackNavigator}
                    />
                  )}
                </>
              )
            ) : !(workSpacesPresentInStore && !isSuccess) ? (
              <>
                {isUserDetailsVisible ? (
                  <Stack.Screen
                    name="userDetails"
                    component={UserDetailsLayout}
                  />
                ) : (
                  <>
                    {!isTeamInviteScreenVisible ? (
                      <Stack.Screen
                        name="CreateWorkspace"
                        component={CreateWorkspaceStackNavigator}
                      />
                    ) : (
                      <>
                        <Stack.Screen
                          name="TeamInvite"
                          component={AcceptTeamInvite}
                          options={{
                            animationEnabled: true,
                            headerShown: false,
                          }}
                        />
                        <Stack.Screen
                          name="TeamInviteSuccess"
                          component={SuccessInviteLayout}
                          options={{
                            animationEnabled: true,
                            headerShown: false,
                          }}
                        />
                      </>
                    )}
                  </>
                )}
              </>
            ) : (
              <>
                {!isOnBoardingSuccess ? (
                  <Stack.Screen
                    name="App"
                    options={{
                      animationEnabled: false,
                      headerShown: false,
                    }}
                    component={AppStackNavigator}
                  />
                ) : (
                  <Stack.Screen
                    name="SuccessScreen"
                    component={SuccessScreen}
                  />
                )}
                <Stack.Screen
                  name="CreateWorkspace"
                  component={CreateWorkspaceStackNavigator}
                />
              </>
            )}
          </Stack.Navigator>
        </View>
      </NavigationContainer>
    </View>
  );
}

const getAppStackScreens = (screens) => {
  return screens.map((prop, key) => {
    return (
      <AppStack.Screen
        key={key}
        name={prop.path}
        component={prop.component}
        options={{
          animationEnabled: false,
          headerShown: false,
        }}
      />
    );
  });
};

const RenderAppSidebar = (
  screens,
  navigation,
  threadCount,
  channelCount,
  isInZonoMoney,
  user,
  linkTo,
  route
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getPathAndParamsFromLocation = (location) => {
    // const queryString = require('query-string');
    const path = encodeURI(location.pathname.substr(1));
    const params = queryString.parse(location.search);
    return { path, params };
  };
  let { path, params } = getPathAndParamsFromLocation(window.location);
  let currentPath = !_.isUndefined(route?.params?.screen)
    ? route?.params?.screen
    : window.location.pathname;
  if (currentPath === '/login' || !!_.isUndefined(currentPath)) {
    currentPath = 'home';
  }
  const hideFromLeftWhenIsInZonoMoney = ['invites'];
  screens = isInZonoMoney
    ? screens.filter((s) => !hideFromLeftWhenIsInZonoMoney.includes(s.path))
    : screens;

  const communicationAppV1WIds = getConfigValue(
    'COMMUNICATION_APP_V1_WIDs'
  ).split(',');

  return screens.map((prop, key) => {
    if (prop.layout === '/admin' && !prop.hide) {
      return (
        <TouchableOpacity
          key={key}
          style={{ marginTop: 8 }}
          onPress={() => {
            navigation.reset({
              routes: [{ name: 'channels' }],
            });
            if (`${prop.path}` === 'invites') {
              navigation.navigate('invites', { screen: 'customers' });
            } else if (`${prop.path}` === 'payments') {
              linkTo('/admin/payments/daybook/details');
            } else {
              navigation.navigate('App', { screen: `${prop.path}` });
            }
            dispatch(clearAppliedFilter());
          }}
        >
          {prop.path === 'home' && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
              }}
            >
              <View
                style={{
                  width: 60,
                  borderRadius: 10,
                  backgroundColor: currentPath.includes('home')
                    ? theme.sideBar.background
                    : 'transparent',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: 8,
                }}
              >
                <View>
                  {/* {currentPath.includes('home') ? (
                    <img
                      src={SVGS.Subtraction}
                      height={26}
                      width={26}
                      style={{
                        alignSelf: 'center',
                        paddingBottom: 2,
                      }}
                    />
                  ) : ( */}
                  <img
                    src={SVGS.HomeIcon}
                    height={26}
                    width={26}
                    style={{
                      alignSelf: 'center',
                      // marginTop: 6,
                      padding: 3,
                    }}
                  />
                  {/* )} */}
                  <Text
                    style={{
                      // marginBottom: 10,
                      color: theme.opacity.primary,
                      // color: path.includes('admin/home') ? '#64e6ba' : '#a1a3b4',
                      textAlign: 'center',
                      fontSize: 12,
                      fontFamily: '"Fira Sans", sans-serif',
                    }}
                  >
                    Home
                  </Text>
                </View>
              </View>
            </View>
          )}
          {/* {communicationAppV1WIds?.includes(user?.workspaceId) &&
            prop.path === 'channels' && (
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'row',
                }}
              >
                <View
                  style={{
                    // height: 49,
                    width: 50,
                    borderRadius: 10,
                    backgroundColor:
                      path.includes('admin/threads/chat') ||
                      path.includes('admin/channels')
                        ? theme.sideBar.background
                        : 'transparent',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 5,
                  }}
                >
                  <Icon
                    type="font-awesome5"
                    name="broadcast-tower"
                    size={24}
                    color={theme.opacity.primary}
                    // color={
                    //   path.includes('admin/threads/chat') ||
                    //   path.includes('admin/channels')
                    //     ? '#64e6ba'
                    //     : '#a1a3b4'
                    // }
                    style={{ alignSelf: 'center' }}
                  />
                  <Text
                    style={{
                      marginBottom: 10,
                      // color:
                      //   path.includes('admin/threads/chat') ||
                      //   path.includes('admin/channels')
                      //     ? '#64e6ba'
                      //     : '#a1a3b4',
                      color: theme.opacity.primary,
                      textAlign: 'center',
                      fontSize: 12,
                      fontFamily: '"Fira Sans", sans-serif',
                    }}
                  >
                    Channels
                  </Text>
                  {threadCount > 0 && (
                    <View
                      style={{
                        alignItems: 'center',
                        borderColor: 'red',
                        justifyContent: 'center',
                        margin: 'auto',
                        position: 'relative',
                        top: -57,
                        left: 18,
                      }}
                    >
                      <Icon type="octicon" name="dot" size={20} color="red" />{' '}
                    </View>
                  )}
                </View>
              </View>
            )} */}

          {
            // !communicationAppV1WIds?.includes(user?.workspaceId) &&
            prop.path === 'communication' && (
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  // flexDirection: 'row',
                }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 60,
                    borderRadius: 10,
                    backgroundColor: currentPath.includes('communication')
                      ? theme.sideBar.background
                      : 'transparent',
                    paddingVertical: 5,
                  }}
                >
                  <View
                    style={{
                      paddingBottom: 3,
                    }}
                  >
                    <Icon
                      type="font-awesome5"
                      name="broadcast-tower"
                      size={24}
                      // color={
                      //   path.includes('admin/communication')
                      //     ? '#64e6ba'
                      //     : '#a1a3b4'
                      // }
                      color={theme.opacity.primary}
                      style={{ alignSelf: 'center' }}
                    />
                  </View>
                  <Text
                    style={{
                      // marginBottom: 10,
                      // color: path.includes('admin/communication')
                      //   ? '#64e6ba'
                      //   : '#a1a3b4',
                      color: theme.opacity.primary,
                      textAlign: 'center',
                      fontSize: 12,
                      fontFamily: '"Fira Sans", sans-serif',
                    }}
                    // numberOfLines={path.includes('admin/communication') ? 2 : 1}
                    numberOfLines={2}
                  >
                    Communication
                  </Text>
                </View>
              </View>
            )
          }
          {
            // !_isEmpty(salesWorkspaceIds) &&
            // salesWorkspaceIds.includes(workspaceId) &&
            prop.path === 'sales' && (
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 60,
                    borderRadius: 10,
                    backgroundColor: currentPath.includes('sales')
                      ? theme.sideBar.background
                      : 'transparent',
                    paddingVertical: 6,
                  }}
                >
                  {/* <View
                    style={{
                      paddingBottom: 3,
                    }}
                  > */}
                  <SalesIcon
                    // color={
                    //   currentPath.includes('sales') ? '#64e6ba' : '#a1a3b4'
                    // }
                    color={theme.opacity.primary}
                    width={24}
                    height={24}
                  />
                  {/* </View> */}
                  <Text
                    style={{
                      color: theme.opacity.primary,
                      // color: currentPath.includes('sales')
                      //   ? '#64e6ba'
                      //   : '#a1a3b4',
                      textAlign: 'center',
                      fontSize: 12,
                      fontFamily: '"Fira Sans", sans-serif',
                    }}
                  >
                    Sales
                  </Text>
                </View>
              </View>
            )
          }
          {prop.path === 'principal' && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
              }}
            >
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 60,
                  borderRadius: 10,
                  backgroundColor: currentPath.includes('principal')
                    ? theme.sideBar.background
                    : 'transparent',
                  paddingVertical: 5,
                }}
              >
                <View
                  style={{
                    padding: 3,
                  }}
                >
                  <PrincipalIcon
                    // color={
                    //   currentPath.includes('principal') ? '#64e6ba' : '#a1a3b4'
                    // }
                    color={theme.opacity.primary}
                    width={24}
                    height={24}
                  />
                </View>
                <Text
                  style={{
                    // marginBottom: 10,
                    // color: currentPath.includes('principal')
                    //   ? '#64e6ba'
                    //   : '#a1a3b4',
                    color: theme.opacity.primary,

                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  Principal
                </Text>
              </View>
            </View>
          )}
          {prop.path === 'invites' && (
            <View>
              <Icon
                type="font-awesome"
                name="group"
                // color={path.includes('admin/invites') ? '#64e6ba' : '#a1a3b4'}
                size={24}
                style={{ alignSelf: 'center' }}
              />
              <Text
                style={{
                  marginBottom: 10,
                  // color: path.includes('admin/invites') ? '#64e6ba' : '#a1a3b4',
                  color: theme.opacity.primary,

                  textAlign: 'center',
                  fontSize: 12,
                  fontFamily: '"Fira Sans", sans-serif',
                }}
              >
                Customers
              </Text>
            </View>
          )}
          {prop.path === 'payments' && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 60,
                  borderRadius: 10,
                  backgroundColor: currentPath.includes('payments')
                    ? theme.sideBar.background
                    : 'transparent',
                  paddingVertical: 5,
                }}
              >
                <View
                  style={{
                    paddingBottom: 3,
                  }}
                >
                  {/* {
                    currentPath.includes('payments') && (
                      //   ? (
                      //   <ZonoMoneySelected />
                      // ) : (
                        )
                        // )
                      } */}
                  <ZonoMoneyIcon />
                </View>
                <Text
                  style={{
                    // color: currentPath.includes('payments')
                    //   ? '#64e6ba'
                    //   : '#a1a3b4',
                    color: theme.opacity.primary,
                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  ZONO Money
                </Text>
              </View>
            </View>
          )}
          {prop.path === 'invoices' && (
            <View>
              <Icon
                name="file-text"
                type="feather"
                size={24}
                color={theme.opacity.primary}
                // color={path === 'admin/invoices' ? '#64e6ba' : '#a1a3b4'}
                // color={currentPath.includes('invoices') ? '#64e6ba' : '#a1a3b4'}
                style={{ alignSelf: 'center' }}
              />

              <Text
                style={{
                  marginBottom: 10,
                  color: theme.opacity.primary,

                  // color: path === 'admin/invoices' ? '#64e6ba' : '#a1a3b4',
                  textAlign: 'center',
                  fontSize: 12,
                  fontFamily: '"Fira Sans", sans-serif',
                }}
              >
                eInvoices
              </Text>
            </View>
          )}
          {prop.path === 'reports' && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 60,
                  borderRadius: 10,
                  backgroundColor: currentPath.includes('reports')
                    ? theme.sideBar.background
                    : 'transparent',
                  paddingVertical: 10,
                }}
              >
                <Icon
                  type="font-awesome"
                  name="file-text"
                  size={24}
                  color={theme.opacity.primary}
                  // color={path === 'admin/reports' ? '#64e6ba' : '#a1a3b4'}
                  style={{ alignSelf: 'center' }}
                />
                <Text
                  style={{
                    color: theme.opacity.primary,
                    // color: path === 'admin/reports' ? '#64e6ba' : '#a1a3b4',
                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  Reports
                </Text>
              </View>
            </View>
          )}
          {prop.path === 'settings' && (
            <Icon
              name="settings-sharp"
              type="ionicon"
              size={24}
              color={theme.opacity.primary}
              // color={path === 'admin/settings' ? '#64e6ba' : '#a1a3b4'}
              style={{ alignSelf: 'center' }}
            />
          )}
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  });
};

export default Routes;
