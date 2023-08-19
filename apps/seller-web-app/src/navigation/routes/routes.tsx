/* eslint-disable react/jsx-no-useless-fragment */
import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, TouchableOpacity, Text, Image } from 'react-native';
import {
  NavigationContainer,
  getStateFromPath,
  RouteProp,
  useLinkTo,
  useNavigation,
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
  AcceptTeamInvite,
} from '@zonofi/seller-components';
import RootModal from '../RootModal';
import {
  NavigationService,
  imageTitle,
  AnalyticsService,
  useGetConnectedPOD,
} from '@zonofi/seller-utilities';
import {
  CreateLoginStackNavigator,
  CreateOnBoardingStackNavigator,
  CreateWorkspaceStackNavigator,
  OnboardingNavigator,
  Screens,
} from '../stacks';
import moment from 'moment-timezone';
import _ from 'lodash';
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getActiveKeyboardHandler,
  getAllSessionData,
  getAllWorkspaces,
  getBrowseProductsStatus,
  getCurrentWorkspaceId,
  getIsAuthenticated,
  getIsInZonoMoney,
  getIsZonoMoneyState,
  getLinkedWorkspaces,
  getUser,
  getUserData,
  getWorkspace,
  getWorkspaceCount,
  getWorkspaces,
  removeEvents,
  selectWorkspace,
  unreadMessageCountThread,
  unreadMessegeCountChannel,
  updateIsZonoMoneyState,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  writeSessionData,
} from '@zonofi/seller-rtk-store';
import {
  getConfigValue,
  ThemeContext,
  Environment,
  colors,
} from '@zonofi/shared';
import LinearGradient from 'react-native-linear-gradient';
import { OrdersCart } from '@zonofi/commerce-masters-stack';
import AppNavigator from '../navigator/app-navigator';
import { FavIcon } from '../../favIcon';

const env = getConfigValue('ENV');

const WorkspaceList = (props) => {
  const { workspaces, workspaceId } = props;
  return workspaces?.map((workspace, key) => {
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
  });
};
const WithLayout = (WrappedComponent) => (props) => {
  const { navigation, isInZonoMoney, user, linkTo, route, theme, isPharma } =
    props;
  const isCfa = user.inviteUserType === 'CFA';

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
            style={[
              {
                backgroundColor: theme.sideBar.background,
                justifyContent: 'space-between',
                paddingTop: 20,
                alignItems: 'center',
                maxWidth: isCfa ? 65 : 65,
                borderRadius: 4,
                marginVertical: 8,
                marginLeft: 10,
                flex: 0.07,
              },
            ]}
          >
            <View>
              {RenderAppSidebar(
                Screens(isCfa),
                navigation,
                isInZonoMoney,
                user,
                linkTo,
                route
              )}
            </View>
            <View
              style={{
                justifyContent: 'center',
                marginBottom: 15,
                alignItems: 'center',
              }}
            >
              <Tooltip />
              <WorkspaceList {...props} />
              {env !== Environment.SELLERPROD &&
                !isPharma &&
                renderAddWorkSpaceIcon()}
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
  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';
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
        {getAppStackScreens(Screens(isCfa))}
      </AppStack.Navigator>
      <RootModal />
    </View>
  );
});

export const AppStackNavigator = (props: AppProps<'home'>) => {
  const { navigation, route } = props || {};
  const linkTo = useLinkTo();
  const channelCount = unreadMessegeCountChannel();
  const threadCount = unreadMessageCountThread();
  const user = getUser();
  const isInZonoMoney = getIsInZonoMoney();
  const workspaces = getAllWorkspaces();
  const workspaceId = getCurrentWorkspaceId();
  // const isZonoMoney = useAppSelector(getIsZonoMoneyState);

  const isZonoMoney = useAppSelector(getIsZonoMoneyState);
  useEffect(() => {
    console.log(' i am zono money 1', isZonoMoney);
    if (isZonoMoney) {
      console.log('i am zono money 2');
      // navigation.reset({
      //   //@ts-ignore
      //   routes: [{ name: 'Sales' }],
      // });
      //@ts-ignore
      navigation.navigate('App', { screen: 'payments' });
    }
    return () => {
      console.log(' i am zono money 2');
    };
  }, [isZonoMoney]);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const connectedPOD = useGetConnectedPOD();
  const isPharma = connectedPOD === 'pharmConnect';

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
      theme={theme}
      isPharma={isPharma}
    />
  );
};

const getValidPath = (path: string) => {
  const workSpacesPresentInStore = getWorkspaceCount();
  const user = getUser();
  const sessionData = getAllSessionData();
  const isUserDetailsVisible = !user?.firstName;
  const isTeamInviteScreenVisible = user?.teamInviteId;
  const isLoginScreenVisible = !user?.id || path.startsWith('/onboarding');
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

const linking = (isPharma: boolean) => {
  return {
    prefixes: ['zono://'], // Todo: YKS - Read documentation
    config: {
      screens: {
        AuthStack: {
          // path: '',
          screens: isPharma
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
        CreateWorkspace: !isPharma && {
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
        OnBoarding: !isPharma && {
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
        TeamInviteSuccess: 'teaminvite-success',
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
                orderDetails: {
                  path: 'orderDetails',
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
                productsMapping: {
                  path: 'productsMapping',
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
                searchAndAdd: {
                  path: 'searchAndAdd',
                },
                returns: {
                  path: 'returns',
                },
                manualReturn: {
                  path: 'manualReturn',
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
            eInvoices: 'einvoices',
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
              path: 'team',
              screens: {
                sentTeamInvitesList: {
                  path: 'members',
                  screens: {
                    path: 'list',
                  }
                },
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
              path: 'myAccount',
              screens: {
                firmDetails: {
                  path: 'firmDetails',
                },
                credentials: {
                  path: 'credentials',
                },
                payment: {
                  path: 'payment',
                },
                notifications: {
                  path: 'notifications',
                },
              },
            },
            imports: {
              path: 'imports',
            },
            batchlog: {
              path: '/imports/batchlog',
            },
            products: 'products',
            schemes: 'schemes',
            customers: 'customers',
            orders: 'orders',
            invoices: 'invoices',
            ledger: 'ledger',
          },
        },
      },
    },

    getStateFromPath(path, config) {
      // You can perform own checks on the path
      console.log('in get state from path', path, config);
      const redirectPaths = {
        '/channels': '/admin/channels',
        '/chat': '/admin/channels/chat',
        '/admin/chat': '/admin/channels/chat',
        '/admin/teaminvites/addTeams': '/admin/team/members/list',
      };
      path = redirectPaths[path] ? redirectPaths[path] : path;
      path = getValidPath(path);
      return getStateFromPath(path, config);
    },
  };
};

function Routes() {
  const workspaces = useAppSelector(getWorkspaces);
  const workSpacesPresentInStore = workspaces?.length;
  const isLoginScreenVisible = !useAppSelector(getIsAuthenticated);
  const user = useAppSelector(getUserData);
  const workspaceData = useAppSelector(getWorkspace);
  const sessionData = getAllSessionData();
  const isSuccess = sessionData?.isSuccess ?? false;
  const isOnBoarding = sessionData?.session?.isOnBoarding ?? true;
  const isOnBoardingSuccess =
    sessionData?.session?.isOnBoardingSuccess ?? false;
  const navigatorRef = React.useRef();
  const routeNameRef = React.useRef();
  const isZonoMoneyT = useAppSelector(getIsZonoMoneyState);

  useReduxDevToolsExtension(navigatorRef);
  const connectedPOD = useGetConnectedPOD();
  const isPharma = connectedPOD === 'pharmConnect';
  const activeHandler = useAppSelector(getActiveKeyboardHandler);
  const activeHandlerRef = useRef(activeHandler); // Create a ref to hold the latest value
  activeHandlerRef.current = activeHandler; // Update the ref with the latest value

  const customKeydownHandler = (event: KeyboardEvent) => {
    if (activeHandlerRef.current) {
      activeHandlerRef.current(event);
    }
  };

  useEffect(() => {
    document.addEventListener('keydown', customKeydownHandler);
    return () => {
      document.removeEventListener('keydown', customKeydownHandler);
    };
  }, []);

  // useEffect(() => {
  //   console.log('is zono money 2');

  //   if (isZonoMoneyT) {

  //     console.log('is zono money 2');
  //     navigation.reset({
  //       //@ts-ignore
  //       routes: [{ name: 'Sales' }],
  //     });
  //     //@ts-ignore
  //     navigation.navigate('ledger');
  //   }
  // }, [isZonoMoneyT]);

  useEffect(() => {
    NavigationService.setTopLevelNavigator(navigatorRef);
  }, []);

  useEffect(() => {
    if (workspaceData?.timeZone) {
      moment.tz.setDefault(workspaceData.timeZone);
    }
  }, [workspaceData?.id]);

  const isUserDetailsVisible = !isPharma && !user?.firstName;
  const isTeamInviteScreenVisible = !isPharma && user?.teamInviteId;
  const isZonoMoney = useAppSelector(getIsZonoMoneyState);
  // eslint-disable-next-line no-constant-condition
  if ((!isPharma || isZonoMoney) && false) {
    return (
      //TODO: BLUNDER Things are there
      <View
        style={{
          flex: 1,
          backgroundColor: 'black',
        }}
      >
        <FavIcon connectedPOD={connectedPOD} />
        <NavigationContainer
          //@ts-ignore
          linking={linking(isPharma)}
          ref={navigatorRef}
          onReady={() => {
            if (routeNameRef)
              routeNameRef.current = NavigationService.getCurrentRoute().name;
          }}
          onStateChange={() => {
            const previousRouteName = routeNameRef?.current;
            const currentRouteName = NavigationService?.getCurrentRoute()?.name;
            if (previousRouteName !== currentRouteName) {
              AnalyticsService.pageView({
                pathname: currentRouteName,
                location: window.location,
              });
            }
            // Save the current route name for later comparison
            if (routeNameRef) {
              routeNameRef.current = currentRouteName;
            }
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
                isPharma ? (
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
                  {isUserDetailsVisible && !isPharma ? (
                    <Stack.Screen
                      name="userDetails"
                      component={UserDetailsLayout}
                    />
                  ) : (
                    <>
                      {!isTeamInviteScreenVisible && !isPharma ? (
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
                  {!isPharma && (
                    <Stack.Screen
                      name="CreateWorkspace"
                      component={CreateWorkspaceStackNavigator}
                    />
                  )}
                </>
              )}
            </Stack.Navigator>
          </View>
          <OrdersCart />
        </NavigationContainer>
      </View>
    );
  } else {
    return <AppNavigator />;
  }
}

const getAppStackScreens = (screens) => {
  return screens.map((prop, key) => {
    return (
      <AppStack.Screen
        key={key}
        name={prop?.path}
        component={prop?.component}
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
  isInZonoMoney,
  user,
  linkTo,
  route
) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  let currPath = !_.isUndefined(route?.params?.screen)
    ? route?.params?.screen
    : window.location.pathname;
  if (currPath === '/login' || !!_.isUndefined(currPath)) {
    currPath = 'home';
  }
  const hideFromLeftWhenIsInZonoMoney = ['invites'];
  screens = isInZonoMoney
    ? screens.filter((s) => !hideFromLeftWhenIsInZonoMoney.includes(s.path))
    : screens;

  const [currentPath, setCurrentPath] = useState(currPath);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const isCfa = user.inviteUserType === 'CFA';

  const renderSideBarButton = (path: string, name: string, icon: string) => {
    if (path === 'sales' && !_.isEmpty(linkedWorkSpaces)) return null;
    if (path === 'principal' && _.isEmpty(linkedWorkSpaces)) return null;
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
              width: isCfa ? 60 : 60,
              backgroundColor: currentPath.includes(path)
                ? theme.sideBar.foreground
                : 'transparent',
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 8,
            },
            !isCfa && { borderRadius: 6 },
          ]}
        >
          <View>
            <Image
              source={{ uri: icon }}
              style={{
                alignSelf: 'center',
                padding: 3,
                height: 24,
                width: 24,
              }}
            />
            <Text
              style={[
                {
                  color: theme.opacity.primary,
                  textAlign: 'center',
                },
                isCfa
                  ? { fontSize: 10, ...theme.fontConfig.bold }
                  : { fontSize: 12, ...theme.fontConfig.regular },
              ]}
            >
              {name}
            </Text>
          </View>
        </View>
        {isCfa && currentPath.includes(path) && (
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

  const navigate = (prop) => {
    navigation.reset({
      routes: [{ name: 'channels' }],
    });
    navigation.reset({
      routes: [{ name: 'principal' }],
    });
    navigation.reset({
      routes: [],
    });

    if (`${prop.path}` === 'invites') {
      navigation.navigate('invites', { screen: 'customers' });
    } else if (`${prop.path}` === 'payments') {
      linkTo('/admin/payments/daybook/details');
    } else {
      navigation.navigate('App', { screen: `${prop.path}` });
    }
    dispatch(clearAppliedFilter());
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };
  const isBrowseProducts = useAppSelector(getBrowseProductsStatus);

  useEffect(() => {
    if (isBrowseProducts) {
      setCurrentPath('principal');
    } else {
      setCurrentPath(currPath);
    }
  }, [currPath, isBrowseProducts]);

  return screens.map((prop, key) => {
    if (prop.layout === '/admin' && !prop.hide) {
      return (
        <TouchableOpacity
          key={key}
          style={{ marginTop: 8 }}
          onPress={() => {
            if (prop.path !== 'payments' && prop.path !== 'communication') {
              dispatch(updateIsZonoMoneyState(false));
            } else {
              // dispatch(updateIsZonoMoneyState(true));
            }

            navigate(prop);
          }}
        >
          {renderSideBarButton(prop.path, prop.name, prop.icon)}
        </TouchableOpacity>
      );
    } else {
      return null;
    }
  });
};

export default Routes;
