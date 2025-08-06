import React, { Fragment, useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import GetAppIcon from '@mui/icons-material/GetApp';
import { CircularProgress } from '@mui/material';

import {
  dispatch,
  getRefreshToken,
  getToken,
  getWorkspace,
  getWorkspaces,
  logOut,
  updateUserPermissions,
  updateWorkspace,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useRegenerateTokenMutation,
  Workspace,
} from '@zonofi/zono-money-store';

import {
  Avatar,
  SVGS,
  TouchableOpacity,
  useInstaller,
  View,
  SELLER_WEBAPP_ROUTES,
  SELLER_WEBAPP_SHARE_ROUTES,
} from '@zonofi/seller-hub';

import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';
import { ReactComponent as EmailIcon } from '@zonofi/svg-icons/envelope.svg';
import { ReactComponent as ArrowLeft } from '@zonofi/svg-icons/arrow_left.svg';

import ConversationsIcon from '../../assets/svgs/conversations.svg';
import OrdersIcon from '../../assets/svgs/order.svg';
import OrdersDashboardIcon from '../../assets/svgs/order-dashboard.svg';
import ManagePriceIcon from '../../assets/svgs/manage-price.svg';
import PaymentIcon from '../../assets/svgs/payment.svg';
import CustomersIcon from '../../assets/svgs/customers.svg';
import Logout from '../../assets/svgs/logout.svg';

import './side-drawer.scss';
import moment from 'moment';
import { isEmpty } from 'lodash';

interface DrawerItems {
  label: string;
  fullMatch?: boolean;
  icon?: string;
  route?: string;
  isExpanded?: boolean;
  children?: Omit<DrawerItems, 'children' | 'isExpanded'>[];
}

const today = moment().format('DD-MM-YYYY');
const week = moment().subtract(7, 'days').format('DD-MM-YYYY');

const DRAWER_ITEMS: DrawerItems[] = [
  {
    label: 'Conversations',
    icon: ConversationsIcon,
    route: SELLER_WEBAPP_ROUTES.CONVERSATION_LIST,
  },
  {
    label: 'Active Customers',
    icon: CustomersIcon,
    route: SELLER_WEBAPP_ROUTES.CUSTOMERS_LIST,
  },
  {
    label: 'Orders to Accept',
    icon: OrdersIcon,
    route: SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
  },
  {
    label: 'Order Dashboard',
    icon: OrdersDashboardIcon,
    isExpanded: false,
    children: [
      {
        label: 'Pending Acceptance',
        route: SELLER_WEBAPP_ROUTES.ACCEPT_ORDERS_LIST,
      },
      {
        label: 'Ready to Dispatch',
        route: SELLER_WEBAPP_ROUTES.FULFILLED_ORDERS_LIST,
      },
      { label: 'Search Orders', route: SELLER_WEBAPP_ROUTES.ORDERS_LIST },
      {
        label: "Today's Orders",
        route: `${SELLER_WEBAPP_ROUTES.ORDERS_LIST}?startDate=${today}&endDate=${today}`,
        fullMatch: true,
      },
      {
        label: "This Week's Orders",
        route: `${SELLER_WEBAPP_ROUTES.ORDERS_LIST}?startDate=${week}&endDate=${today}`,
        fullMatch: true,
      },
    ],
  },
  {
    label: 'Manage Pricing',
    icon: ManagePriceIcon,
    isExpanded: false,
    children: [
      {
        label: 'Product Availability',
        route: SELLER_WEBAPP_ROUTES.PRODUCT_AVAILABILITY,
      },
      { label: 'Global Product Prices', route: SELLER_WEBAPP_ROUTES.PRICING },
      {
        label: 'Share Catalog',
        route: SELLER_WEBAPP_SHARE_ROUTES.SHARE_AVAILABILTY,
      },
      {
        label: 'Customer Pricing',
        route: SELLER_WEBAPP_ROUTES.CUSTOMER_PRICING,
      },
    ],
  },
  {
    label: 'Payments',
    icon: PaymentIcon,
    isExpanded: false,
    children: [
      { label: 'Collect Payment', route: SELLER_WEBAPP_ROUTES.PAYMENT },
      { label: 'Accept Payment', route: SELLER_WEBAPP_ROUTES.ACCEPT_PAYMENTS },
      { label: 'Send Invoices', route: SELLER_WEBAPP_ROUTES.INVOICES_LIST },
    ],
  },
];

const CurrentWorkspaceCard: React.FC<{ workspace: Workspace | null }> = ({
  workspace,
}) => {
  if (!workspace) return null;
  return (
    <div className="side-drawer-header--left">
      <Avatar
        profileUrl={workspace.profilePic}
        id={workspace.id}
        title={workspace.spaceName}
        size={40}
      />
      <View>
        <span className="side-drawer-header--text font-semibold">
          {workspace.spaceName}
        </span>
        <span className="side-drawer-header--subtext font-regular">
          {workspace.code}
        </span>
      </View>
    </div>
  );
};

export const SideDrawer: React.FC<{ open?: boolean; onClose?: () => void }> = ({
  open = false,
  onClose,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentWorkspace = useAppSelector(getWorkspace);
  const workspacesList = useAppSelector(getWorkspaces);
  const token = useAppSelector(getToken) || '';
  const refreshToken = useAppSelector(getRefreshToken) || '';

  const [getUserPermissionsReq] = useLazyGetUserPermissionsQuery();
  const [regenerateToken] = useRegenerateTokenMutation();
  const { canInstall, handleInstall } = useInstaller();

  const [items, setItems] = useState(DRAWER_ITEMS);
  const [switchWorkspace, setSwitchWorkspace] = useState(false);
  const [loadingWorkspaceId, setLoadingWorkspaceId] = useState('');

  const currentPath = location.pathname;
  const currentPathWithParams = `${location.pathname}${location.search}`;

  const filteredWorkspaces = useMemo(() => {
    return workspacesList?.filter((w) => w.id !== currentWorkspace?.id);
  }, [workspacesList, currentWorkspace?.id]);

  useEffect(() => {
    if (!open) return;
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (!item.children) return item;
        const activeChild = item.children.some(
          ({ route }) => route === currentPath
        );
        return { ...item, isExpanded: activeChild };
      })
    );
  }, [currentPath, open]);

  const onWorkspaceSelect = async (workspace: Workspace) => {
    setLoadingWorkspaceId(workspace.id);
    try {
      await regenerateToken({
        token,
        refreshToken,
        workspaceId: workspace.id,
      }).unwrap();
      dispatch(updateWorkspace(workspace));
      const response = await getUserPermissionsReq().unwrap();
      if (!isEmpty(response)) {
        dispatch(updateUserPermissions(response));
      }
      onClose?.();
    } finally {
      setLoadingWorkspaceId('');
      setSwitchWorkspace(false);
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: '80vw',
          bgcolor: '#1A2B44',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '16px',
          height: '100dvh',
          boxSizing: 'border-box',
        },
      }}
    >
      {switchWorkspace ? (
        <div className="side-drawer-root">
          <div className="side-drawer-root--workspace-header">
            <TouchableOpacity onPress={() => setSwitchWorkspace(false)}>
              <ArrowLeft color="#ffffff" width={20} height={20} />
            </TouchableOpacity>
            <span className="side-drawer-header--text font-semibold">
              Workspaces
            </span>
          </div>

          <div className="side-drawer-divider" />
          <span className="side-drawer-header--subtext-v2 font-regular">
            Selected Workspace
          </span>
          <div className="side-drawer-header">
            <CurrentWorkspaceCard workspace={currentWorkspace} />
            <img
              src={SVGS.Checked}
              width={20}
              height={20}
              className="side-drawer-header--check"
            />
          </div>

          <div className="side-drawer-divider" />
          <span className="side-drawer-header--subtext-v2 font-regular">
            Other Workspaces
          </span>
          {filteredWorkspaces?.map((workspace) => {
            const isLoading = loadingWorkspaceId === workspace.id;
            return (
              <div
                key={workspace.id}
                className="side-drawer-list-item"
                style={{ position: 'relative', opacity: isLoading ? 0.6 : 1 }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
                onClick={() => !isLoading && onWorkspaceSelect(workspace)}
              >
                <CurrentWorkspaceCard workspace={workspace} />
                {isLoading && (
                  <div className="side-drawer-loader">
                    <CircularProgress size={20} color="inherit" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <>
          <div className="side-drawer-root">
            <div className="side-drawer-header">
              <CurrentWorkspaceCard workspace={currentWorkspace} />
              <IconButton onClick={onClose} sx={{ color: '#fff' }}>
                <CloseIcon />
              </IconButton>
            </div>

            {filteredWorkspaces?.length > 0 && (
              <TouchableOpacity
                className="side-drawer-workspaces"
                onPress={() => setSwitchWorkspace(true)}
              >
                <img src={SVGS.Synchronize} />
                <span className="side-drawer-workspaces--text font-semibold">
                  Switch Workspace
                </span>
              </TouchableOpacity>
            )}

            <div className="side-drawer-divider" />

            <div className="side-drawer-list">
              {items.map(
                ({ icon, label, route, children = [], isExpanded }) => (
                  <Fragment key={label}>
                    <div
                      className="side-drawer-list-item font-semibold"
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          'rgba(255,255,255,0.1)')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = 'transparent')
                      }
                      onClick={() => {
                        if (route) {
                          navigate(route);
                          onClose?.();
                        } else {
                          setItems((prev) =>
                            prev.map((x) =>
                              x.label === label
                                ? { ...x, isExpanded: !x.isExpanded }
                                : x
                            )
                          );
                        }
                      }}
                    >
                      <div className="side-drawer-list-item-label">
                        <img src={icon} alt={label} />
                        <span>{label}</span>
                      </div>
                      {children.length > 0 && (
                        <img
                          src={isExpanded ? SVGS.ArrowUp : SVGS.ArrowDown}
                          className="side-drawer-header--check"
                        />
                      )}
                    </div>

                    {isExpanded && (
                      <div className="side-drawer-list-child">
                        {children.map(
                          ({
                            label: childLabel,
                            route: childRoute,
                            fullMatch,
                          }) => {
                            const isActive = fullMatch
                              ? childRoute === currentPathWithParams
                              : childRoute === currentPath;
                            return (
                              <div
                                key={childLabel}
                                className="side-drawer-list-child-item font-regular"
                                style={
                                  isActive ? { borderLeftColor: 'white' } : {}
                                }
                                onClick={() => {
                                  if (childRoute) {
                                    navigate(childRoute);
                                    onClose?.();
                                  }
                                }}
                              >
                                {childLabel}
                              </div>
                            );
                          }
                        )}
                      </div>
                    )}
                  </Fragment>
                )
              )}
            </div>
          </div>

          <div className="side-drawer-footer font-regular">
            <div className="side-drawer-list">
              {canInstall && (
                <div
                  className="install-btn font-semibold"
                  onClick={handleInstall}
                >
                  <GetAppIcon height={20} width={20} />
                  Install as App
                </div>
              )}
            </div>

            <div
              className="logout-btn font-semibold"
              onClick={() => dispatch(logOut())}
            >
              <img src={Logout} alt="logout icon" height={20} width={20} />
              Logout
            </div>

            <div className="side-drawer-divider" />
            <div className="contact-container">
              <div className="side-drawer-contact-label">Contact Us</div>
              <div className="contact-row">
                <PhoneIcon height={16} width={16} />
                <a
                  href="tel:+917893051518"
                  className="side-drawer-contact-link"
                >
                  +91 - 7893051518
                </a>
                |
                <EmailIcon height={16} width={16} />
                <a
                  href="mailto:support@zotok.ai"
                  className="side-drawer-contact-link"
                >
                  support@zotok.ai
                </a>
              </div>
              <div className="side-drawer-powered">
                Powered by <span>ZoTok</span>
              </div>
            </div>
          </div>
        </>
      )}
    </Drawer>
  );
};
