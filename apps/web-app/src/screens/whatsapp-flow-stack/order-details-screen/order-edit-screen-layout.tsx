import { Global } from '@emotion/react';
import {
  Box,
  Button,
  Tooltip,
  SwipeableDrawer,
  Typography,
  styled,
} from '@mui/material';
import { grey } from '@mui/material/colors';
import { getFormattedAmount } from '@zonofi/common';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/zono-money-design-system';
import { OrderData, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  Product,
  ProductListResponse,
  ProductVariant,
  getCustomerInvite,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import React, { useContext, useState } from 'react';

type ProductsData = {
  searchKey: string;
  products: ProductVariant[];
  setSearchKey: (val: string) => void;
};
type Props = {
  orderData: OrderData;
  productsData: ProductsData;
  onIncrement: (id: any) => void;
  onDecrement: (id: any) => void;
  onConfirm: () => void;
  handleAddProductFromSearch: (id) => void;
  handleReplaceProductFromSearch: (id) => void;
  setSelectedOrderLineId: (id) => void;
  onChangeQuantity: (id: any, qty: any) => void;
};

// Drawer Find Product start
const drawerBleeding = 56;

const Root = styled('div')(({ theme }) => ({
  height: '100%',
  backgroundColor:
    theme.palette.mode === 'light'
      ? grey[100]
      : theme.palette.background.default,
}));
const StyledBox = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'light' ? '#fff' : grey[800],
}));
const Puller = styled('div')(({ theme }) => ({
  width: 30,
  height: 6,
  backgroundColor: theme.palette.mode === 'light' ? grey[300] : grey[900],
  borderRadius: 3,
  position: 'absolute',
  top: 8,
  left: 'calc(50% - 15px)',
}));

const OrderEditScreenLayout = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { buyer, seller } = inviteDetails;

  // Drawer Find Product start
  // const { window } = props;
  const [open, setOpen] = React.useState(false);
  const [isSearchDrawer, setIsSearchDrawer] = React.useState(false);
    const [quantityMap, setQuantityMap] = React.useState({});

    const toggleDrawer = (newOpen: boolean) => () => {
      setOpen(newOpen);
      setIsSearchDrawer(false);
    };

    const toggleSearchDrawer = (newOpen: boolean) => () => {
      setIsSearchDrawer(true);
      setOpen(newOpen);
    };
    // This is used only for the example
    // const container = window !== undefined ? () => window().document.body : undefined;
    // Drawer Find Product end

    // find product addtocart button
    const [quantity, setQuantity] = useState(0);

    const handleIncrease = () => {
      setQuantity((prevQuantity) => prevQuantity + 1);
    };
    const handleDecrease = () => {
      setQuantity((prevQuantity) => (prevQuantity > 1 ? prevQuantity - 1 : 0));
    };

    const { orderData, productsData } = props;

    console.log(productsData, 'productsData');

    React.useEffect(() => {
      let quantityMapData = {};
      orderData.lines.forEach((item) => {
        quantityMapData[item.poFileLineId] = item?.quantity;
      });
      setQuantityMap({ ...quantityMapData });
      console.log(
        quantityMap,
        'quantity map =====================================>'
      );
    }, [orderData]);
    return (
      <div
        className="order_screen"
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          background: '#F1F2F4',
          ...theme.fontConfig.regular,
        }}
      >
        <div
          id="header_section"
          style={{
            position: 'fixed',
            top: 0,
            zIndex: 9,
            background: '#589981',
            width: '100%',
            height: '52px',
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0px 14px',
            margin: '0px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <img height={18} src={SVGS.UserProfileIcon} />
            </div>
            <div
              style={{
                paddingLeft: '10px',
                fontSize: '16px',
                lineHeight: '20px',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              Hello, {buyer?.name}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src={SVGS.ZoTokLogo} />
          </div>
        </div>
        <div
          id="ordersummary_main_section"
          style={{
            width: '100%',
            height: '100%',
            padding: '0px 14px',
            margin: '52px 0 45px',
            boxSizing: 'border-box',
          }}
        >
          <div
            id="ordersummary_top"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 0',
            }}
          >
            <div>
              <h3
                style={{
                  padding: '0 0 0px',
                  margin: 0,
                  fontSize: '20px',
                  lineHeight: '20px',
                  color: '#091E42',
                  ...theme.fontConfig.condensedSemiBold,
                }}
              >
                Order summary
              </h3>
              <p
                style={{
                  padding: 0,
                  margin: 0,
                  fontSize: '12px',
                  color: '#758195',
                }}
              >
                Created on{' '}
                {moment(props?.orderData?.createdDate).format(
                  'DD MMM YYYY, hh:mm A'
                )}
              </p>
            </div>
            <div>
              <p
                style={{
                  background: '#EAEAEA',
                  borderRadius: '2px',
                  boxShadow: 'none',
                  border: 'none',
                  padding: '6px 10px',
                  margin: 0,
                  color: '#555555',
                  fontSize: '14px',
                  ...theme.fontConfig.condensedSemiBold,
                }}
              >
                Draft
              </p>
            </div>
          </div>
          <div
            id="search_section"
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: 0,
              margin: '0 0 12px',
            }}
          >
            <div
              style={{
                height: '37px',
                display: 'flex',
                justifyContent: 'start',
                alignItems: 'center',
                gap: '5px',
                padding: '0 14px',
              }}
            >
              <Button
                disableRipple
                disableFocusRipple
                disableElevation
                sx={{
                  all: 'unset',
                  cursor: 'pointer',
                  textAlign: 'center',
                  background: 'none',
                  boxShadow: 'none',
                  border: 0,
                  padding: 0,
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onClick={toggleSearchDrawer(true)}
              >
                <p
                  style={{
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <img height={20} width={20} src={SVGS.SearchIconOrder} />
                </p>
                <input
                  style={{ border: 0, fontSize: '16px', color: '#B3B9C4' }}
                  type="text"
                  placeholder="Search products to add"
                />
              </Button>
            </div>
          </div>

          {/* <div
            id="search_section"
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: 0,
              margin: '0 0 12px',
            }}
          >
            {orderData?.lines?.length} items in the order
          
          <div
            id="ordersummary_itemlist"
            style={{ padding: '0px 0 8px', margin: '0px' }}
          >
              {orderData?.lines.map((lineItem, index) => (
                <div
                  key={lineItem?.title}
                  style={{
                    // borderBottom: '1px solid #F1F2F4',
                    borderBottom:
                      index === orderData.lines.length - 1
                        ? 'none'
                        : '1px solid #F1F2F4',
                    padding: '14px 16px',
                    margin: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  onClick={toggleSearchDrawer(true)}
                >
                  <p
                    style={{
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <img height={20} width={20} src={SVGS.SearchIconOrder} />
                  </p>
                  <input
                    style={{ border: 0, fontSize: '16px', color: '#B3B9C4' }}
                    type="text"
                    placeholder="Search products to add"
                  />
              
                </div>)}
         
        </div> */}

          <div
            id="itemorder_section"
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: 0,
              margin: '0 0 10px',
            }}
          >
            <h4
              style={{
                padding: '14px 16px',
                margin: 0,
                fontSize: '18px',
                color: '#091E42',
                borderBottom: '1px solid #F1F2F4',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              {orderData?.lines?.length} items in the order
            </h4>
            <div
              id="ordersummary_itemlist"
              style={{ padding: '0px 0 8px', margin: '0px' }}
            >
              {orderData?.lines.map((lineItem) => (
                <div
                  key={lineItem?.title}
                  style={{
                    borderBottom: '1px solid #F1F2F4',
                    padding: '14px 16px',
                    margin: 0,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <div>
                    <h4
                      style={{
                        padding: '0 0 4px',
                        margin: 0,
                        fontSize: '14px',
                        lineHeight: '16px',
                        color: '#091E42',
                        ...theme.fontConfig.condensedSemiBold,
                      }}
                    >
                      {lineItem?.title || '-'}
                    </h4>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'start',
                        alignItems: 'start',
                        padding: 0,
                        margin: 0,
                        gap: '4px',
                      }}
                    >
                      <span
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          marginTop: '2px',
                        }}
                      >
                        <img
                          style={{ padding: '0 0px 0 0' }}
                          src={SVGS.ErrorIcon}
                          height={10}
                          width={10}
                        />
                      </span>
                      <p
                        style={{
                          fontSize: '11px',
                          color: '#664400',
                          padding: 0,
                          margin: 0,
                          lineHeight: '12px',
                        }}
                      >
                        Price available on order confirmation
                      </p>
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <div>
                      <Box sx={{ textAlign: 'center' }}>
                        <Tooltip title="Replace" arrow>
                          <Button
                            style={{ width: '16px', minWidth: '16px' }}
                            onClick={() => {
                              toggleDrawer(true);
                              setOpen(true);
                              props?.setSelectedOrderLineId(
                                lineItem?.orderLineId
                              );
                            }}
                          >
                            <img height={16} width={16} src={SVGS.Replace} />
                          </Button>
                        </Tooltip>
                      </Box>
                    </div>
                    <div
                      style={{
                        border: '1px solid #000',
                        borderRadius: '16px',
                        display: 'flex',
                        visibility: lineItem?.productVariantId
                          ? 'visible'
                          : 'hidden',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '2px',
                        padding: '0px 4px',
                        width: '70px',
                        height: '28px',
                        lineHeight: '28px',
                      }}
                    >
                      <Button
                        disableRipple
                        disableFocusRipple
                        disableElevation
                        sx={{
                          all: 'unset',
                          cursor: 'pointer',
                          textAlign: 'center',
                          width: '12px',
                          height: '28px',
                          lineHeight: '32px',
                          background: 'none',
                          boxShadow: 'none',
                          border: 0,
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        onClick={() =>
                          props?.onDecrement(lineItem?.productVariantId)
                        }
                      >
                        <img height={12} width={12} src={SVGS.MinusIcon} />
                      </Button>
                      <input
                        style={{
                          margin: '0px',
                          minWidth: '22px',
                          padding: 0,
                          fontSize: '14px',
                          textAlign: 'center',
                          border: 0,
                        }}
                        type="number"
                        key={lineItem?.poFileLineId}
                        onKeyDown={(e) => {
                          e.key === 'Enter' &&
                            props?.onChangeQuantity(
                              lineItem?.productVariantId,
                              quantityMap[lineItem?.poFileLineId]
                            );
                        }}
                        // on={(e) => {
                        //   e.target.value &&
                        //     props?.onChangeQuantity(
                        //       lineItem?.productVariantId,
                        //       Number(e.target.value)
                        //     );
                        // }}
                        onChange={(e) => {
                          let initialQuantiyMap = quantityMap;
                          initialQuantiyMap[lineItem?.poFileLineId] = Number(
                            e.target.value
                          );
                          setQuantityMap({ ...initialQuantiyMap });
                          console.log(
                            e.target.value,
                            initialQuantiyMap,
                            '================================&'
                          );
                        }}
                        value={quantityMap[lineItem?.poFileLineId]}
                      ></input>
                      <Button
                        disableRipple
                        disableFocusRipple
                        disableElevation
                        sx={{
                          all: 'unset',
                          cursor: 'pointer',
                          textAlign: 'center',
                          width: '12px',
                          height: '28px',
                          lineHeight: '32px',
                          background: 'none',
                          boxShadow: 'none',
                          border: 0,
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        onClick={() =>
                          props?.onIncrement(lineItem?.productVariantId)
                        }
                      >
                        <img height={12} width={10} src={SVGS.PlusIcon} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div id="findproduct_drawer">
            {open && (
              <Global
                styles={{
                  '.MuiDrawer-root > .MuiPaper-root': {
                    height: `calc(94% - 100px)`,
                    overflow: 'visible',
                    ...theme.fontConfig.regular,
                  },
                }}
              />
            )}

            <SwipeableDrawer
              anchor="bottom"
              open={open}
              onClose={toggleDrawer(false)}
              onOpen={toggleDrawer(true)}
              swipeAreaWidth={drawerBleeding}
              disableSwipeToOpen={true}
              ModalProps={{
                keepMounted: false,
              }}
            >
              <StyledBox
                sx={{
                  position: 'absolute',
                  top: '-100px',
                  borderTopLeftRadius: 24,
                  borderTopRightRadius: 24,
                  visibility: 'visible',
                  right: 0,
                  left: 0,
                  ...theme.fontConfig.regular,
                }}
              >
                <Puller />
                <Typography
                  component="div"
                  sx={{
                    padding: '20px 14px 10px',
                    color: 'text.secondary',
                    ...theme.fontConfig.regular,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: '18px',
                        color: '#091E42',
                        ...theme.fontConfig.condensedSemiBold,
                        padding: 0,
                        margin: 0,
                      }}
                    >
                      {isSearchDrawer ? 'Find Product' : 'Replace Product'}
                    </h3>
                    <Button
                      disableRipple
                      disableFocusRipple
                      disableElevation
                      sx={{
                        all: 'unset',
                        cursor: 'pointer',
                        textAlign: 'center',
                        background: 'none',
                        boxShadow: 'none',
                        border: 0,
                        padding: 0,
                        margin: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: `${theme.fontConfig.condensedSemiBold} !important`,
                        fontSize: '16px',
                        color: '#32A7E8',
                        width: 'auto',
                        minWidth: 'auto',
                        textTransform: 'capitalize',
                      }}
                      onClick={toggleDrawer(false)}
                    >
                      Close
                    </Button>
                  </div>
                  <div
                    id="find_search_section"
                    style={{
                      background: '#fff',
                      borderRadius: '8px',
                      padding: 0,
                      margin: '10px 0px 5px',
                    }}
                  >
                    <div
                      style={{
                        height: '37px',
                        display: 'flex',
                        justifyContent: 'start',
                        alignItems: 'center',
                        gap: '5px',
                        padding: '0 10px',
                        border: '1px solid #DCDFE4',
                        borderRadius: '8px',
                      }}
                    >
                      <p
                        style={{
                          padding: 0,
                          margin: 0,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <img
                          height={20}
                          width={20}
                          src={SVGS.SearchIconOrder}
                        />
                      </p>
                      <input
                        style={{
                          border: 0,
                          fontSize: '16px',
                          color: '#B3B9C4',
                          fontFamily: `${theme.fontConfig.regular} !important`,
                        }}
                        type="text"
                        placeholder="Search product to replace"
                        value={productsData?.searchKey}
                        onChange={(e) =>
                          productsData?.setSearchKey(e.target.value)
                        }
                      />
                    </div>
                  </div>
                </Typography>
              </StyledBox>
              <StyledBox
                sx={{
                  px: '14px',
                  pb: '20px',
                  height: '100%',
                  overflow: 'auto',
                  ...theme.fontConfig.regular,
                  background: '#F1F2F4',
                  mt: '0px',
                }}
              >
                <div id="findproduct_itemlist" style={{ margin: '22px 0 0' }}>
                  {productsData?.products?.map((product) => {
                    const isProductAlreadyAdded = props?.orderData?.lines?.find(
                      (item) =>
                        item?.productVariantId === product?.productVariantId
                    );
                    return (
                      <div
                        key={product?.name}
                        style={{
                          background: '#fff',
                          borderRadius: '12px',
                          border: '1px solid #DCDFE4',
                          padding: '14px 16px',
                          margin: '0 0 8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <div>
                          <div
                            style={{
                              background: '#E8D6FE',
                              padding: '2px',
                              margin: '0 0 2px',
                              width: '112px',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              gap: '5px',
                              borderRadius: '2px',
                            }}
                          >
                            <img
                              height={10}
                              src={SVGS.DiscountIconFindProduct}
                            />
                            <span
                              style={{
                                fontSize: '10px',
                                color: '#8C3CFF',
                                ...theme.fontConfig.condensedSemiBold,
                              }}
                            >
                              BUY 60 QTY, 5% OFF
                            </span>
                          </div>
                          <h4
                            style={{
                              padding: '0 0 5px',
                              margin: 0,
                              fontSize: '14px',
                              lineHeight: '16px',
                              color: '#091E42',
                              ...theme.fontConfig.condensedSemiBold,
                            }}
                          >
                            {product?.name}
                          </h4>
                          <p
                            style={{
                              padding: '0 0 0px',
                              margin: 0,
                              fontSize: '14px',
                              color: '#091E42',
                              display: 'flex',
                              justifyContent: 'start',
                              alignItems: 'center',
                              gap: 4,
                              ...theme.fontConfig.condensedSemiBold,
                            }}
                          >
                            <span
                              style={{
                                fontSize: '12px',
                                color: '#758195',
                                display: 'block',
                              }}
                            >
                              Pack Size
                            </span>
                            <span>{product?.packSize}</span>
                          </p>
                        </div>
                        <div
                          style={{
                            border: '1px solid #000',
                            borderRadius: '16px',
                            width: '70px',
                            height: '28px',
                            ...theme.fontConfig.condensedSemiBold,
                          }}
                        >
                          {quantity === 0 ? (
                            <Button
                              disableRipple
                              disableFocusRipple
                              disableElevation
                              sx={{
                                all: 'unset',
                                cursor: 'pointer',
                                textAlign: 'center',
                                background: 'none',
                                border: '0px',
                                boxShadow: 'none',
                                width: '70px',
                                height: '28px',
                                lineHeight: '28px',
                                color: isProductAlreadyAdded ? 'green' : '#000',
                                fontSize: '14px',
                                fontFamily: `${theme.fontConfig.condensedSemiBold} !important`,
                                padding: '0px',
                                margin: '0px',
                              }}
                              onClick={() => {
                                if (!isProductAlreadyAdded) {
                                  isSearchDrawer &&
                                    props.handleAddProductFromSearch(
                                      product?.productVariantId
                                    );
                                  !isSearchDrawer &&
                                    props.handleReplaceProductFromSearch(
                                      product?.productVariantId
                                    );
                                  setOpen(false);
                                }
                              }}
                            >
                              {isProductAlreadyAdded
                                ? 'ADDED'
                                : isSearchDrawer
                                ? 'ADD'
                                : 'Replace'}
                            </Button>
                          ) : (
                            <div
                              style={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                width: '70px',
                                fontSize: '14px',
                                height: '28px',
                              }}
                            >
                              <Button
                                disableRipple
                                disableFocusRipple
                                disableElevation
                                sx={{
                                  all: 'unset',
                                  cursor: 'pointer',
                                  textAlign: 'center',
                                  width: '18px',
                                  height: '28px',
                                  background: 'none',
                                  boxShadow: 'none',
                                  border: 0,
                                  padding: 0,
                                  margin: 0,
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                                onClick={handleDecrease}
                              >
                                <img
                                  height={12}
                                  width={12}
                                  src={SVGS.MinusIcon}
                                />
                              </Button>
                              <span
                                style={{
                                  margin: '0px',
                                  width: '24px',
                                  padding: 0,
                                  fontSize: '14px',
                                  textAlign: 'center',
                                }}
                              >
                                {quantity}
                              </span>
                              <Button
                                disableRipple
                                disableFocusRipple
                                disableElevation
                                sx={{
                                  all: 'unset',
                                  cursor: 'pointer',
                                  textAlign: 'center',
                                  width: '18px',
                                  height: '28px',
                                  background: 'none',
                                  boxShadow: 'none',
                                  border: 0,
                                  padding: 0,
                                  margin: 0,
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                }}
                                onClick={handleIncrease}
                              >
                                <img
                                  height={12}
                                  width={10}
                                  src={SVGS.PlusIcon}
                                />
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </StyledBox>
            </SwipeableDrawer>
          </div>

          <div
            id="bill_details"
            style={{
              background: '#fff',
              borderRadius: '8px',
              padding: 0,
              margin: '0 0 10px',
            }}
          >
            <h4
              style={{
                padding: '14px 16px',
                margin: 0,
                fontSize: '18px',
                color: '#091E42',
                borderBottom: '1px solid #F1F2F4',
                ...theme.fontConfig.condensedSemiBold,
              }}
            >
              Bill details
            </h4>
            <div
              id="billdetails_list"
              style={{
                padding: '14px 16px',
                margin: 0,
                fontSize: '14px',
                color: '#091E42',
              }}
            >
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '0px 0 10px',
                  margin: '0px',
                }}
              >
                <li style={{ width: '80px' }}>SKU Count</li>
                <li
                  style={{
                    borderBottom: '1px dashed #acacac',
                    width: 'calc(100% - 170px)',
                    height: '1px',
                  }}
                ></li>
                <li style={{ width: '90px', textAlign: 'right' }}>
                  {props?.orderData?.lines?.length < 10
                    ? props?.orderData?.lines?.length
                        .toString()
                        .padStart(2, '0')
                    : props?.orderData?.lines?.length}
                </li>
              </ul>
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '0px 0 10px',
                  margin: '0px',
                }}
              >
                <li style={{ width: '110px' }}>Order Amount</li>
                <li
                  style={{
                    borderBottom: '1px dashed #acacac',
                    width: 'calc(100% - 200px)',
                    height: '1px',
                  }}
                ></li>
                <li style={{ width: '90px', textAlign: 'right' }}>
                  {' '}
                  {getFormattedAmount(props?.orderData?.total)}
                </li>
              </ul>
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '0px 0 10px',
                  color: '#2ABB7F',
                  margin: '0px',
                  ...theme.fontConfig.condensedSemiBold,
                }}
              >
                <li style={{ width: '120px' }}>Scheme Savings</li>
                <li
                  style={{
                    borderBottom: '1px dashed #acacac',
                    width: 'calc(100% - 210px)',
                    height: '1px',
                  }}
                ></li>
                <li style={{ width: '90px', textAlign: 'right' }}>
                  {' '}
                  - {getFormattedAmount(props?.orderData?.discount)}
                </li>
              </ul>
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '0px 0 10px',
                  margin: '0px',
                }}
              >
                <li style={{ width: '105px' }}>Gross Amount</li>
                <li
                  style={{
                    borderBottom: '1px dashed #acacac',
                    width: 'calc(100% - 195px)',
                    height: '1px',
                  }}
                ></li>
                <li style={{ width: '90px', textAlign: 'right' }}>
                  {' '}
                  {getFormattedAmount(
                    props?.orderData?.total - props?.orderData?.discount
                  )}
                </li>
              </ul>
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '0px 0 10px',
                  margin: '0px',
                }}
              >
                <li style={{ width: '70px' }}>GST Tax</li>
                <li
                  style={{
                    borderBottom: '1px dashed #acacac',
                    width: 'calc(100% - 160px)',
                    height: '1px',
                  }}
                ></li>
                <li
                  style={{
                    color: '#DD360C',
                    width: '90px',
                    textAlign: 'right',
                  }}
                >
                  + {getFormattedAmount(props?.orderData?.tax)}
                </li>
              </ul>
              <ul
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  listStyle: 'none',
                  padding: '10px 0',
                  margin: '0px 0 0',
                  fontWeight: 'bold',
                  borderTop: '1px solid #F1F2F4',
                  ...theme.fontConfig.condensedSemiBold,
                }}
              >
                <li>Net Order Amount</li>
                <li style={{ textAlign: 'right' }}>
                  {' '}
                  {getFormattedAmount(props?.orderData?.totalWithTax)}
                </li>
              </ul>
            </div>
          </div>

          {/* <div
          id="order_summary"
          style={{
            background: '#fff',
            borderRadius: '8px',
            padding: 0,
            margin: '0 0 10px',
          }}
        >
          <h4
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '18px',
              color: '#091E42',
              borderBottom: '1px solid #F1F2F4',
              ...theme.fontConfig.condensedSemiBold,
            }}
          >
            Order summary
          </h4>
          <div
            id="ordersummary_list"
            style={{
              padding: '14px 16px',
              margin: 0,
              fontSize: '12px',
              color: '#091E42',
            }}
          >
            <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 10px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>Order Id</li>
              <li
                style={{
                  ...theme.fontConfig.condensedSemiBold,
                  fontSize: '14px',
                }}
              >
                {props?.orderData?.orderNumber || '-'}
              </li>
            </ul>
            <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 10px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>
                Invoice Id
              </li>
              <li
                style={{
                  ...theme.fontConfig.condensedSemiBold,
                  fontSize: '14px',
                }}
              >
                INVB5283126
              </li>
            </ul>
            <ul
              style={{
                listStyle: 'none',
                padding: '0px 0 10px',
                margin: '0px',
              }}
            >
              <li style={{ color: '#758195', padding: '0 0 4px' }}>
                Payment Id
              </li>
              <li
                style={{
                  ...theme.fontConfig.condensedSemiBold,
                  fontSize: '14px',
                }}
              >
                765038728503717436
              </li>
            </ul>
          </div>
        </div> */}

          <div
            id="bottom_sendorder_section"
            style={{
              position: 'fixed',
              bottom: 0,
              zIndex: 1,
              width: 'calc(100% - 28px)',
              height: '52px',
              padding: '0px',
              margin: '0px',
            }}
            onClick={props?.onConfirm}
          >
            <Button
              disableRipple
              disableFocusRipple
              disableElevation
              sx={{
                all: 'unset',
                cursor: 'pointer',
                textAlign: 'center',
                background: '#000',
                boxShadow: 'none',
                border: 0,
                padding: 0,
                margin: 0,
                fontFamily: `${theme.fontConfig.condensedSemiBold} !important`,
                fontSize: '16px',
                color: '#fff',
                lineHeight: '52px',
                width: '100%',
                borderTopLeftRadius: '8px',
                borderTopRightRadius: '8px',
                fontWeight: 600,
              }}
            >
              Send Order
            </Button>
          </div>

          {/* <div
            id="bottom_sendorder_section"
            style={{
              position: 'fixed',
              bottom: 0,
              zIndex: 1,
              width: '100%',
              height: '52px',
              padding: '24px 0 10px 0',
              margin: '0',
              background:
                'linear-gradient(0deg, rgb(255, 255, 255), rgba(250, 208, 196, 0.0))',
            }}
            onClick={props?.onConfirm}
          >
            <Button
              disableRipple
              disableFocusRipple
              disableElevation
              sx={{
                all: 'unset',
                cursor: 'pointer',
                textAlign: 'center',
                background: '#000',
                boxShadow: 'none',
                border: 0,
                borderRadius: '12px',
                padding: 0,
                margin: '0 14px',
                fontFamily: `${theme.fontConfig.condensedSemiBold} !important`,
                fontWeight: 600,
                fontSize: '16px',
                color: '#fff',
                lineHeight: '52px',
                width: 'calc(100% - 28px)',
                '&:hover': {
                  background: '#000', // Ensures background remains the same on hover
                  boxShadow: 'none', // Ensures no shadow on hover
                },
                '&:focus': {
                  outline: 'none', // Removes the default focus outline
                  background: '#000', // Ensures background remains the same on focus
                  boxShadow: 'none', // Ensures no shadow on focus
                },
                '&:active': {
                  background: '#000', // Ensures background remains the same on active
                  boxShadow: 'none', // Ensures no shadow on active
                },
              }}
            >
              Send Order
            </Button>
          </div> */}
        </div>
      </div>
    );
};

export default OrderEditScreenLayout;
