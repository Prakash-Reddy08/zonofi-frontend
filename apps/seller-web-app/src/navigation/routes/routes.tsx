import React, { useEffect } from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import {
  NavigationContainer,
  getStateFromPath,
  useNavigationState,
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
  ZonoMoneySelected,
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
  screens,
} from '../stacks';
import moment from 'moment-timezone';
import Icon from 'react-native-easy-icon';
import queryString from 'query-string';
import _ from 'lodash';
import {
  dispatch,
  getAllSessionData,
  getAllThreads,
  getChannelsCount,
  getIsAuthenticated,
  getToken,
  getUserData,
  getWorkspace,
  getWorkspaces,
  selectWorkspace,
  useAppSelector,
  useLazyGetInvoiceListQuery,
  useLazyGetKycDetailsQuery,
  useSendLoginInfoToServerMutation,
  writeSessionData,
} from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/shared';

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

type AppStackNavigationProp = StackNavigationProp<AppStackParamList>;
type AppStackRouteProp = RouteProp<AppStackParamList, 'channels'>;

type AppProps = {
  route: AppStackRouteProp;
  navigation: AppStackNavigationProp;
};

const env = getConfigValue('ENV');
const Stack = createStackNavigator();

const AppStack = createStackNavigator<AppStackParamList>();

function Routes() {
  const workspaces = useAppSelector(getWorkspaces);
  const workspaceId = workspaces ? workspaces[0]?.id : '';
  const workSpacesPresentInStore = workspaces?.length;
  const isLoginScreenVisible = !useAppSelector(getIsAuthenticated);
  const user = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  const isInZonoMoney = workspaceData.isInZonoMoney;
  const sessionData = useAppSelector(getAllSessionData);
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

  const WorkspaceList = () => {
    return (
      <>
        {workspaces.map((workspace, key) => {
          return (
            <TouchableOpacity
              key={key}
              style={{
                justifyContent: 'center',
                marginTop: 15,
              }}
              onPress={() => {
                dispatch(selectWorkspace(workspace));
                // dispatch(clearSession());
                // dispatch(eventsOperations.removeEvents());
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
    // const {onPress, event, eventParams = {}, ...otherProps} = props;
    const { navigation, threadCount, channelCount, isInZonoMoney } = props;

    // console.log(props);

    // console.log('render Layout', navigation);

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
              // linkTo('/workspace/create/form');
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
        <View style={{ flex: 1, backgroundColor: 'yellow' }}>
          <View style={{ flexDirection: 'row', flex: 1 }}>
            <View
              style={{
                flex: 0.07,
                minWidth: 70,
                backgroundColor: '#2d2f39',
                justifyContent: 'space-between',
                paddingTop: 20,
                alignItems: 'center',
              }}
            >
              <View>
                {renderAppSidebar(
                  screens,
                  navigation,
                  threadCount,
                  channelCount,
                  isInZonoMoney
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
                <WorkspaceList />
                {env !== 'production' && renderAddWorkSpaceIcon()}
              </View>
            </View>

            <View style={{ flexGrow: 1, backgroundColor: 'black' }}>
              <WrappedComponent {...props} />
            </View>
          </View>
        </View>
      </View>
    );
  };

  const AppStackWithLayout = WithLayout((props) => {
    return (
      <View
        style={{
          flex: 1,
          minWidth: 200,
        }}
      >
        <AppStack.Navigator
          initialRouteName="home"
          screenOptions={({ route, navigation }) => {
            return {
              // headerMode: 'screen',
              // headerShown: false,
              headerMode: 'float',
              headerShown: false,
            };
          }}
        >
          {getAppStackScreens(screens)}
          {/* <Stack.Screen
            name="channelDetails"
            component={Chats}
            options={{
              animationEnabled: true,
              headerShown: false,
            }}
          /> */}
          {/* <AppStack.Screen name="chatsChannel" component={Chats} /> */}
        </AppStack.Navigator>
        <RootModal {...props} />
      </View>
    );
  });

  const getValidPath = (path: string) => {
    const isUserDetailsVisible = !user?.firstName;
    const isTeamInviteScreenVisible = user?.teamInviteId;
    const isLoginScreenVisible = !user?.mobile;
    const isSuccess = sessionData?.isSuccess ?? false;
    const isWorkspaceCreationFlowInApp =
      sessionData?.isWorkspaceCreationFlowInApp ?? false;

    if (isLoginScreenVisible && path.startsWith('/onboarding')) {
      return path;
    } else if (isLoginScreenVisible) {
      path = '/login';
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
          screens: {
            Login: { path: '/login' },
            TermsAndConditions: { path: '/termsAndConditions' },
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
                ledger: {
                  path: 'ledger',
                  screens: { details: { path: 'details' } },
                },
                customers: {
                  path: 'customers',
                },
                schemes: {
                  path: 'schemes',
                },
                createScheme: {
                  path: 'createScheme',
                },
                settings: {
                  path: 'settings',
                  screens: { cfa: { path: 'cfa' } },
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
              // exact: true,
            },
            // ledgerDetails: {
            //   path: 'principal/ledgerDetails',
            //   screens: {
            //     order: {
            //       path: 'principal/order',
            //     },
            //   },
            // },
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
        CreateWorkspace: {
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
        OnBoarding: {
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
      },
    },
    getStateFromPath(path, config) {
      // You can perform own checks on the path
      // console.log('in get state from path', path, config);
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

  const AppStackNavigator = ({
    navigation,
    route,
    channelCount,
    threadCount,
    isInZonoMoney,
  }) => {
    const state = useNavigationState((state) => state);

    const linkTo = useLinkTo();
    // // console.log(
    //   '374',
    //   navigation,
    //   route,
    //   state,
    //   window.location,
    //   getPathFromState(state),
    // );
    // console.log('Appstack', window.location, route);

    useEffect(() => {
      // chatUtils.initialize();
      //PushNotificationsHandler.setUpFirebase(linkTo);
      NavigationService.setUpLinkTo(linkTo);
    }, [linkTo]);

    return (
      <AppStackWithLayout
        threadCount={threadCount}
        navigation={navigation}
        route={route}
        linkTo={linkTo}
        channelCount={channelCount}
        isInZonoMoney={isInZonoMoney}
      />
    );
  };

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
    // bugsnagService.notify({
    //   error: 'Web test check',
    //   // metadata: {fromGlobalHandler: true, isFatal: true},
    // });
  };

  // useEffect(() => {
  //   upsertBugsnagUser();
  //   upsertAnalytics();
  // }, [upsertAnalytics, upsertBugsnagUser, user]);

  const sendLoginInfo = () => {
    // console.log('called in index LoginInfo', user);

    if (user && !_isEmpty(user)) {
      sendLoginInfoToServer({
        mobile: user.mobile,
      });
    }
  };

  const setUpAnalytics = () => {
    // console.log('analyticsService setup', user);
    AnalyticsService.start(user);
    AnalyticsService.setUser(user);
  };

  const upsertBugsnagUser = () => {
    if (user?.id) {
      // console.log('setting user in bugsnag', user);
      bugsnagService.getInstance();
      //.setUser(user.id, user.email || '', user.firstName);
      // console.log('setting user in bugsnag 1', user);
    }
  };

  const upsertAnalytics = () => {
    if (user?.id) {
      // console.log('setting user in Analytics', user);
      AnalyticsService.setUser(user);
    }
  };
  useEffect(() => {
    sendLoginInfo();
    setupBugsnag();
    setUpAnalytics();
  }, [sendLoginInfo, setUpAnalytics, setupBugsnag]);
  const isUserDetailsVisible = !user?.firstName;
  const isTeamInviteScreenVisible = user?.teamInviteId;

  console.log(
    'workSpacesPresentInStore',
    workSpacesPresentInStore,
    isWorkspaceCreationFlowInApp,
    isLoginScreenVisible,
    // isSuccess,
    // workSpacesPresentInStore && !isSuccess,
    isOnBoardingSuccess,
    // threadCount,
    channelCount
  );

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
          // console.log('in ready', NavigationService.getCurrentRoute());
          routeNameRef.current = NavigationService.getCurrentRoute().name;
        }}
        onStateChange={() => {
          const previousRouteName = routeNameRef.current;
          const currentRouteName = NavigationService.getCurrentRoute().name;
          // console.log('chk nav', previousRouteName, currentRouteName);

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
            {isLoginScreenVisible && (
              <Stack.Screen
                name="AuthStack"
                component={CreateLoginStackNavigator}
              />
            )}
            {isLoginScreenVisible && isOnBoarding && (
              <Stack.Screen
                name="OnBoarding"
                component={CreateOnBoardingStackNavigator}
              />
            )}
            {!isLoginScreenVisible &&
            !(workSpacesPresentInStore && !isSuccess) ? (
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
                  >
                    {(props) => (
                      <AppStackNavigator
                        {...props}
                        channelCount={channelCount}
                        threadCount={threadCount}
                        isInZonoMoney={isInZonoMoney}
                      />
                    )}
                  </Stack.Screen>
                ) : (
                  <Stack.Screen
                    name="SuccessScreen"
                    component={SuccessScreen}
                  />
                )}
                {isWorkspaceCreationFlowInApp && (
                  <Stack.Screen
                    name="CreateWorkspace"
                    component={CreateWorkspaceStackNavigator}
                  />
                )}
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
    // console.log('dashboard prop', prop, key);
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

const renderAppSidebar = (
  screens,
  navigation,
  threadCount,
  channelCount,
  isInZonoMoney
) => {
  const getPathAndParamsFromLocation = (location) => {
    // const queryString = require('query-string');
    const path = encodeURI(location.pathname.substr(1));
    const params = queryString.parse(location.search);
    return { path, params };
  };
  const user = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspace).id;
  let { path, params } = getPathAndParamsFromLocation(window.location);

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
            } else {
              navigation.navigate('App', { screen: `${prop.path}` });
            }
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
              <View>
                {path.includes('admin/home') ? (
                  <img
                    src={SVGS.Subtraction}
                    height={26}
                    width={26}
                    style={{
                      alignSelf: 'center',
                      paddingBottom: 2,
                    }}
                  />
                ) : (
                  <img
                    src={SVGS.HomeIcon}
                    height={26}
                    width={26}
                    style={{
                      alignSelf: 'center',
                      paddingBottom: 2,
                    }}
                  />
                )}
                <Text
                  style={{
                    marginBottom: 10,
                    color: path.includes('admin/home') ? '#64e6ba' : '#a1a3b4',
                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  Home
                </Text>
              </View>
            </View>
          )}
          {communicationAppV1WIds?.includes(workspaceId) &&
            prop.path === 'channels' && (
              <View
                style={{
                  height: 49,
                }}
              >
                <Icon
                  type="font-awesome5"
                  name="broadcast-tower"
                  size={24}
                  color={
                    path.includes('admin/threads/chat') ||
                    path.includes('admin/channels')
                      ? '#64e6ba'
                      : '#a1a3b4'
                  }
                  style={{ alignSelf: 'center' }}
                />
                <Text
                  style={{
                    marginBottom: 10,
                    color:
                      path.includes('admin/threads/chat') ||
                      path.includes('admin/channels')
                        ? '#64e6ba'
                        : '#a1a3b4',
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
            )}

          {!communicationAppV1WIds?.includes(workspaceId) &&
            prop.path === 'communication' && (
              <View
                style={{
                  alignItems: 'center',
                  justifyContent: 'center',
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
                    color={
                      path.includes('admin/communication')
                        ? '#64e6ba'
                        : '#a1a3b4'
                    }
                    style={{ alignSelf: 'center' }}
                  />
                </View>
                <Text
                  style={{
                    marginBottom: 10,
                    color: path.includes('admin/communication')
                      ? '#64e6ba'
                      : '#a1a3b4',
                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  Communication
                </Text>
              </View>
            )}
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
                    paddingBottom: 3,
                  }}
                >
                  <SalesIcon
                    color={path.includes('admin/sales') ? '#64e6ba' : '#a1a3b4'}
                    width={24}
                    height={24}
                  />
                </View>
                <Text
                  style={{
                    marginBottom: 10,
                    color: path.includes('admin/sales') ? '#64e6ba' : '#a1a3b4',
                    textAlign: 'center',
                    fontSize: 12,
                    fontFamily: '"Fira Sans", sans-serif',
                  }}
                >
                  Sales
                </Text>
              </View>
            )
          }
          {prop.path === 'principal' && (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <View
                style={{
                  paddingBottom: 3,
                }}
              >
                <PrincipalIcon
                  color={
                    path.includes('admin/principal') ? '#64e6ba' : '#a1a3b4'
                  }
                  width={24}
                  height={24}
                />
              </View>
              <Text
                style={{
                  marginBottom: 10,
                  color: path.includes('admin/principal')
                    ? '#64e6ba'
                    : '#a1a3b4',
                  textAlign: 'center',
                  fontSize: 12,
                  fontFamily: '"Fira Sans", sans-serif',
                }}
              >
                Principal
              </Text>
            </View>
          )}
          {prop.path === 'invites' && (
            <View>
              <Icon
                type="font-awesome"
                name="group"
                color={path.includes('admin/invites') ? '#64e6ba' : '#a1a3b4'}
                size={24}
                style={{ alignSelf: 'center' }}
              />
              <Text
                style={{
                  marginBottom: 10,
                  color: path.includes('admin/invites') ? '#64e6ba' : '#a1a3b4',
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
                  paddingBottom: 3,
                }}
              >
                {path.includes('admin/payments/') ? (
                  <ZonoMoneySelected />
                ) : (
                  <ZonoMoneyIcon />
                )}
              </View>
              <Text
                style={{
                  marginBottom: 10,
                  color: path.includes('admin/payments/')
                    ? '#64e6ba'
                    : '#a1a3b4',
                  textAlign: 'center',
                  fontSize: 12,
                  fontFamily: '"Fira Sans", sans-serif',
                }}
              >
                ZONO Money
              </Text>
            </View>
          )}
          {prop.path === 'invoices' && (
            <View>
              <Icon
                name="file-text"
                type="feather"
                size={24}
                color={path === 'admin/invoices' ? '#64e6ba' : '#a1a3b4'}
                style={{ alignSelf: 'center' }}
              />

              <Text
                style={{
                  marginBottom: 10,
                  color: path === 'admin/invoices' ? '#64e6ba' : '#a1a3b4',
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
            <View>
              <Icon
                type="font-awesome"
                name="file-text"
                size={24}
                color={path === 'admin/reports' ? '#64e6ba' : '#a1a3b4'}
                style={{ alignSelf: 'center' }}
              />
              <Text
                style={{
                  marginBottom: 10,
                  color: path === 'admin/reports' ? '#64e6ba' : '#a1a3b4',
                  textAlign: 'center',
                  fontSize: 12,
                  fontFamily: '"Fira Sans", sans-serif',
                }}
              >
                Reports
              </Text>
            </View>
          )}
          {prop.path === 'settings' && (
            <Icon
              name="settings-sharp"
              type="ionicon"
              size={24}
              color={path === 'admin/settings' ? '#64e6ba' : '#a1a3b4'}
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
