import {
  dispatch,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, ALL_ROUTES, SHARED_SVGS } from '@zonofi/shared';
import React, { useContext, useState, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useNavigationService } from '@zonofi/seller-utilities';

export interface CreateOrderDropdownProps {
  isCfa?: boolean;
  showCheckbox?: boolean;
  setHandleCheckBox?: (value: boolean) => void;
}

export const CreateOrderDropdown: React.FC<CreateOrderDropdownProps> = ({
  isCfa = false,
  setHandleCheckBox,
  showCheckbox,
}) => {
  const themeContext = useContext(ThemeContext);
  const { theme } = themeContext;
  const navigate = useNavigate();
  const navigateFunctions = useNavigationService();
  const selectedPrincipalName = useAppSelector(
    getPrincipalWorkspaceDetails
  ).spaceName;

  const goToUploadOrder = (m) => {
    dispatch(updateHeaderVisible(false));
    navigate(ALL_ROUTES.ORDER_UPLOAD.path + '?m=' + m);
  };
  const goToProductsPage = () => {
    dispatch(updateHeaderVisible(false));
    navigateFunctions.navigateToManualOrderFromCreateOrderDropdown();
  };

  const [headerOpened, setHeaderOpened] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [submenuAnchorEl, setSubmenuAnchorEl] = useState(null);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
    setHeaderOpened(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSubmenuAnchorEl(null);
    setHeaderOpened(false);
  };

  const handleOpenSubmenu = (event) => {
    setSubmenuAnchorEl(event.currentTarget);
  };

  const handleCloseSubmenu = () => {
    setSubmenuAnchorEl(null);
  };
  // const [showCheckboxes, setShowCheckboxes] = useState(false);
  const popupRef = useRef<{ close: () => void } | null>(null);

  const dropdownOptions: {
    title: string;
    description: string;
    action: any;
    icon?: string;
    children?: {
      id: string;
      title: string;
      description: string;
      action: any;
      image: string;
    }[];
    id: string;
  }[] = useMemo(() => {
    return [
      {
        id: 'manual',
        title: 'Search and Add Products',
        description:
          'Choose customer and add products by searching SKUs, names or categories',
        icon: Z_SVGS.SearchNewIcon,
        action: goToProductsPage,
      },
      {
        id: 'cart',
        title: 'Cart Order Upload',
        description:
          'Upload SKU, Customer and Quantity. Prices will be picked from catalog and totals will be auto-calculated',
        icon: Z_SVGS.CartIcon,
        action: () => {},
        children: [
          {
            id: 'cart1',
            title: 'Regular File',
            description: 'Simple rows with SKUs, Customer, and Quantity.',
            image: Z_SVGS.ExcelFile,
            action: () => goToUploadOrder('cart'),
          },
          {
            id: 'cart2',
            title: 'Pivot File',
            description:
              'Customers in rows, SKUs in columns, quantities in the grid.',
            image: Z_SVGS.PivotFile,
            action: () => goToUploadOrder('cart'),
          },
        ],
      },
      {
        id: 'universal',
        title: 'Universal Order Upload',
        description:
          'Upload full order file with SKU, Customer, Price, Tax, and Quantity. System uses values from the import directly.',
        icon: Z_SVGS.OrdersIcon,
        action: () => goToUploadOrder('order'),
      },
      {
        id: 'tags',
        title: 'Assign Tags',
        description: 'Assign tags to orders',
        icon: SHARED_SVGS.TagBlackIcon,
        action: () => {
          setHandleCheckBox?.(true);
          popupRef.current?.close(); // Close the popup on click
        },
      },
    ];
  }, [goToProductsPage, goToUploadOrder, setHandleCheckBox]);

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleOpenMenu}
        startIcon={
          <SHARED_SVGS.AddCircleUnfilled
            color="#33a7e8"
            width={18}
            height={18}
          />
        }
        endIcon={
          <img
            src={SHARED_SVGS.ArrowDownBlue}
            alt=""
            style={{
              transition: 'transform 0.3s ease',
              transform: headerOpened ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          />
        }
        sx={{
          color: '#33A7E8',
          textTransform: 'none',
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          marginRight: '4px',
          marginLeft: '4px',
          backgroundColor: headerOpened ? '#e8f4fb' : '#e8f4fb',
          borderColor: headerOpened ? '#78c4ef' : 'transparent',
          '&:hover': {
            backgroundColor: '#e0f2fe',
            borderColor: '#33A7E8',
          },
          fontSize: {
            xs: 14, // Default for extra small screens
            sm: 14, // Small screens
            md: 14, // Medium screens
            lg: 14, // Large screens (up to 1440px)
            xl: 16, // Extra large screens (1441px and above)
          },
        }}
      >
        Create Order
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
        slotProps={{
          paper: {
            style: {
              borderRadius: 8,
              boxShadow: '0px 0px 12px 0px #00000040',
              overflow: 'hidden',
              marginTop: '4px',
            },
          },
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        {dropdownOptions?.map((item) =>
          item?.children ? (
            <MenuItem
              key={item.id}
              onClick={handleOpenSubmenu}
              sx={{
                alignItems: 'center',
                width: 380,
                gap: 1.5,
                padding: '8px 12px!important',
                '&:hover': {
                  backgroundColor: '#EBF6FD !important',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: '24px !important' }}>
                <img src={item.icon} width={25} alt="" />
              </ListItemIcon>
              <Box>
                <Typography
                  className="seller-font-size-subheading primary-font-regular"
                  sx={{
                    whiteSpace: 'normal',
                    wordBreak: 'break-word',
                    color: '#000',
                  }}
                >
                  {item.title}
                </Typography>
                {item.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="seller-font-size-small primary-font-regular"
                    sx={{
                      whiteSpace: 'normal',
                      wordBreak: 'break-word',
                      color: '#595959',
                    }}
                  >
                    {item.description}
                  </Typography>
                )}
              </Box>
              <ListItemIcon sx={{ justifyContent: 'flex-end' }}>
                <img alt="right-btn" src={Z_SVGS.RightArrowBlack} />
              </ListItemIcon>
            </MenuItem>
          ) : (
            <MenuItem
              key={item.id}
              onClick={() => {
                item.action();
                handleCloseMenu();
              }}
              sx={{
                alignItems: 'center',
                width: 380,
                gap: 1.5,
                padding: '8px 12px!important',
                '&:hover': {
                  backgroundColor: '#EBF6FD !important',
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: '24px !important' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <img src={item.icon} width={25} alt="" />
                </div>
              </ListItemIcon>
              <Box sx={{ flex: 1 }}>
                <Typography
                  className="seller-font-size-subheading primary-font-regular"
                  sx={{ color: '#000' }}
                >
                  {item.title}
                </Typography>
                {item.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="seller-font-size-small primary-font-regular"
                    sx={{
                      whiteSpace: 'normal',
                      wordBreak: 'break-word',
                      color: '#595959',
                    }}
                  >
                    {item.description}
                  </Typography>
                )}
              </Box>
            </MenuItem>
          )
        )}
      </Menu>

      <Menu
        anchorEl={submenuAnchorEl}
        open={Boolean(submenuAnchorEl)}
        onClose={handleCloseSubmenu}
        slotProps={{
          paper: {
            style: {
              borderRadius: '8px',
              boxShadow: '0px 0px 12px 0px #00000040',
              overflow: 'hidden',
              marginTop: '4px',
            },
          },
        }}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      >
        {dropdownOptions
          ?.find((m) => m?.id === 'cart')
          ?.children?.map((child) => (
            <MenuItem
              key={child.id}
              onClick={() => {
                child.action();
                handleCloseMenu();
              }}
              sx={{
                alignItems: 'center',
                gap: 1,
                width: 250,
                padding: '8px 12px!important',
                '&:hover': {
                  backgroundColor: '#EBF6FD !important',
                },
              }}
            >
              <ListItemIcon>
                <img src={child.image} alt={child.title} width={32} />
              </ListItemIcon>
              <Box>
                <Typography
                  className="seller-font-size-subheading primary-font-regular"
                  sx={{ color: '#000' }}
                >
                  {child.title}
                </Typography>
                {child.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    className="seller-font-size-small primary-font-regular"
                    sx={{
                      whiteSpace: 'normal',
                      wordBreak: 'break-word',
                      color: '#595959',
                    }}
                  >
                    {child.description}
                  </Typography>
                )}
              </Box>
            </MenuItem>
          ))}
      </Menu>
    </>
  );
};

export default CreateOrderDropdown;
