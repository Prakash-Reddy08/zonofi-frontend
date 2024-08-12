import { Global } from '@emotion/react';
import {
    Box,
    Button,
    Tooltip,
    SwipeableDrawer,
    Typography,
    styled,
  } from '@mui/material';
import Avatar from '@mui/material/Avatar';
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
import "./catalogue-screen.scss";
import { unset } from 'lodash';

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



export const CatalogueScreen:React.FC = (props: Props) =>{
    const { theme } = useContext(ThemeContext);
    const inviteDetails = useAppSelector(getCustomerInvite);
    const { buyer, seller } = inviteDetails;

    const [orderItems, setOrderItems] = useState([
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Chilly Powder Premium 500 gm',
        buyingPrice: 151,
        qty: 10,
        totalAmount: 0,
      },
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Sauce - Red Chilli Premium 200 gm',
        buyingPrice: 38,
        mrp: 40,
        qty: 60,
        totalAmount: 0,
      },
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Masala - Biryani Pulav, Premium 50 gm',
        buyingPrice: 74,
        qty: 10,
        totalAmount: 0,
      },
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Khatta Dhokla Instant Mix 200 gm',
        buyingPrice: 60,
        qty: 10,
        totalAmount: 0,
      },
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Papad - Moong, Premium 200 gm',
        buyingPrice: 80,
        qty: 10,
        totalAmount: 0,
      },
      {
        sku: 'TMNQPKJNCKSN',
        title: 'Pickle - Khatta Mitha, Premium 325 gm',
        buyingPrice: 100,
        qty: 10,
        totalAmount: 0,
      },
    ]);

    const [counts, setCounts] = useState(
      orderItems.map(() => ({ addCount: 0, removeCount: 0, activeCount: 0 }))
    );
    const [isInCart, setIsInCart] = useState(orderItems.map(() => false));
  
    // Handles increment of product count
    const handleAdd = (index) => { // index added here to track the specific product
      const newCounts = [...counts];
      const newOrderItems = [...orderItems];
      newCounts[index].addCount += 1;
      newCounts[index].activeCount += 1;
      // Recalculate total amount for the product
        newOrderItems[index].totalAmount =
        newOrderItems[index].buyingPrice * newCounts[index].activeCount;

      setCounts(newCounts);
      setOrderItems(newOrderItems); // Update orderItems state
    };
  
    // Handles decrement of product count
    const handleRemove = (index) => { // index added here to track the specific product
      const newCounts = [...counts];
      const newOrderItems = [...orderItems];
      if (newCounts[index].activeCount > 0) {
        newCounts[index].removeCount += 1;
        newCounts[index].activeCount -= 1;
        // Recalculate total amount for the product
          newOrderItems[index].totalAmount =
          newOrderItems[index].buyingPrice * newCounts[index].activeCount;

        setCounts(newCounts);
        setOrderItems(newOrderItems); // Update orderItems state
        if (newCounts[index].activeCount === 0) {
          const newIsInCart = [...isInCart];
          newIsInCart[index] = false;
          setIsInCart(newIsInCart);
        }
      }
    };
  
     // Handles adding the product to the cart
  const handleAddToCart = (index) => {
    const newIsInCart = [...isInCart];
    const newOrderItems = [...orderItems]; // Create a copy of orderItems

    newIsInCart[index] = true;

    // Calculate total amount when adding to cart
    newOrderItems[index].totalAmount =
      newOrderItems[index].buyingPrice * (counts[index].activeCount + 1); // Initial quantity is 1

    setIsInCart(newIsInCart);
    setOrderItems(newOrderItems); // Update orderItems state
    handleAdd(index);
  };

    

    return (
        <div className="screen" style={{ background: '#F1F2F4', ...theme.fontConfig.regular }}>
          {/* header section start  */}
          <div id="header_section">
          <div className='left_sec'>
            <div>
            <div className='leftname' style={{ ...theme.fontConfig.condensedSemiBold, }}>RK</div>
            </div>
            <div className='head_name' style={{ ...theme.fontConfig.condensedSemiBold, }}>
              {/* {buyer?.name} */}
              <h3>Ramesh Kirana</h3>
              <span className='catalogue'>Catalogue</span>
            </div>
          </div>
          <div className='right_sec'>
            <div className='search'><img height={32} src={SVGS.SearchIcon} /></div>
            <div className='cart'><img height={32} src={SVGS.CartIconOrder} /><span style={{ ...theme.fontConfig.condensedSemiBold, }}>0</span></div>
          </div>
        </div>
        {/* header section end  */}
        {/* main section start  */}
          <div className='main-section'>
            <div className="order_item_cat">
            <div className='select'><Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Masalas <span className='ordercat_close'>x</span></Button></div>
            <div className='cat_scroll_section'>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>All</Button>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Blended</Button>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Cooking Pastes</Button>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Herbs & Seasoning</Button>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Powdered Spices</Button>
            <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='order_cat'>Whole Spices</Button>
            </div>
          </div>
          <div className='order_item_sec'>
              {
               orderItems.map((item, index) => (
                <div className='item_list' key={item.sku}>
                  <div className="left">
                      <p className='sku'>SKU: {item.sku}<span className='offer_sticker'><img height={10} src={SVGS.DiscountIconFindProduct} /> BUY 60 QTY, 5% OFF</span></p>
                      <h4 className='title'>{item.title}</h4>
                      <div className='price_sec'>
                      <p className='buyingprice'><span>₹</span>{item.buyingPrice}</p>
                      <p className='mrp'>{item.mrp}</p>
                      </div>
                  </div>
                  <div className="right">
                      <div className='qty_btn'>
                        {isInCart[index] ? (
                              <>
                                <div className='addToCart_edit'>
                                  <Button style={{...theme.fontConfig.regular}} className='desc' onClick={() => handleRemove(index)}><img className="svg-icon" height={18} src={SVGS.MinusIcon} /></Button>
                                  <span style={{...theme.fontConfig.condensedSemiBold}} className='count'> {counts[index].activeCount} </span>
                                  <Button style={{...theme.fontConfig.regular}} className='inc' onClick={() => handleAdd(index)}><img className="svg-icon" height={14} src={SVGS.PlusIcon} /></Button>
                                </div>
                              </>
                            ) : (
                              <Button style={{...theme.fontConfig.condensedSemiBold}} 
                              disableRipple
                              disableFocusRipple
                              disableElevation sx={{all:'unset',}} className='addToCart'
                                    onClick={() => handleAddToCart(index)}>
                                      Add to Cart
                              </Button>
                            )}
                      </div>
                      {isInCart[index] && (
                        <div className="total_price"><span>₹</span>{item.totalAmount}</div>
                      )}
                  </div>
                </div>
               ))
              }
              </div>
          </div>
        {/* main section end  */}
        {/* footer section start */}
          <div className="catalogue_footer_sec">
              <div className="catalogue_footer_sec_list">
                <div className='left'>
                  <h5>2 Items - 70 Qty - ₹28343</h5>
                  <p>Savings from scheme ₹1200</p>
                </div>
                <div className='right'>
                <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset',}} className='ViewCart'>View Cart <img className="svg-icon" height={14} src={SVGS.RightArrow} /></Button>
                </div>
              </div>
          </div>      
        {/* footer section end */}
        </div>
    )
}