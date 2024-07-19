import { LoadingSpinner, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  OrderDetailsView,
  OrderEditView,
} from '@zonofi/zono-money-whatsapp-stack';
import {
  getCustomerInvite,
  showToast,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useNotifyToBuyerMutation,
} from '@zonofi/zono-money-store';
import {
  ErrorVariants,
  OrderData,
  OrderStatusEnum,
  dispatch,
  extractDataFromOrder,
  extractDataFromPO,
  useAppSelector,
} from '@zonofi/zono-money-helpers';
import { Dimensions, StyleSheet } from 'react-native';
import '../whatsapp-flow.scss';
import { isEmpty } from 'lodash';
import { SVGS, ToastComponent } from '@zonofi/zono-money-design-system';
import { getConfigValue } from '@zonofi/common';
import { display } from '@mui/system';
import { Svg } from 'react-native-svg';

import { Global } from '@emotion/react';
import { styled } from '@mui/material/styles';
import { grey } from '@mui/material/colors';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';

// Drawer Find Product start
const drawerBleeding = 56;

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
}
const Root = styled('div')(({ theme }) => ({
  height: '100%',
  backgroundColor:
    theme.palette.mode === 'light' ? grey[100] : theme.palette.background.default,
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
// Drawer Find Product end
  
export const OrderDetailsScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const params = useParams();
  const { orderId } = params;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const { seller, inviteId } = inviteDetails;
  const [isEdit, setIsEdit] = useState(false);

  const { height } = Dimensions.get('window');
  const [data, setData] = useState<OrderData>();

  const [fetchOrder, fetchOrderResponse] = useGetOrderDetailsMutation();
  const [fetchPoFile, fetchPoFileResponse] = useGetTrackPODetailsMutation();
  const [notifyToBuyer, notifyToBuyerResponse] = useNotifyToBuyerMutation();

  const isPoFile = isNaN(Number(orderId));

  const getOrder = async () => {
    if (isPoFile) {
      await fetchPoFile({
        workspaceId: seller?.workspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(orderId),
          sortBy: 'sequence',
          sortDirection: 'ASC',
          customerId: inviteId,
        },
      });
    } else {
      fetchOrder({
        workspaceId: seller?.workspaceId,
        orderId: Number(orderId),
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: inviteId,
        },
      });
    }
  };

  useEffect(() => {
    getOrder();
  }, [orderId]);

  useEffect(() => {
    if (fetchOrderResponse?.isSuccess && fetchOrderResponse?.data) {
      if (isEmpty(fetchOrderResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromOrder(fetchOrderResponse?.data);
        setData(data);
      }
    }
  }, [fetchOrderResponse]);

  useEffect(() => {
    if (fetchPoFileResponse?.isSuccess && fetchPoFileResponse?.data) {
      if (isEmpty(fetchPoFileResponse?.data)) {
        setData(undefined);
      } else {
        const data = extractDataFromPO(fetchPoFileResponse?.data);
        setData(data);
      }
    }
  }, [fetchPoFileResponse]);

  const onConfirm = () => {
    if (data?.poFileId)
      notifyToBuyer({
        sellerWorkspaceId: seller?.workspaceId,
        poFileId: data?.poFileId,
        customerId: inviteId,
      });
  };

  useEffect(() => {
    if (notifyToBuyerResponse?.isSuccess) {
      console.log('SHOW TOAST');
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Redirecting to Whatsapp...',
          responseStatus: 'Order Modified',
          type: ErrorVariants.SUCCESS,
          dismissText: 'GO TO WHATSAPP',
        })
      );
    }
  }, [notifyToBuyerResponse]);

  const showLoader = useMemo(
    () =>
      !isPoFile
        ? fetchOrderResponse?.isUninitialized || fetchOrderResponse?.isLoading
        : fetchPoFileResponse?.isUninitialized ||
          fetchPoFileResponse?.isLoading,
    [
      fetchOrderResponse?.isLoading,
      fetchOrderResponse?.isUninitialized,
      fetchPoFileResponse?.isLoading,
      fetchPoFileResponse?.isUninitialized,
      isPoFile,
    ]
  );

  const onDismiss = () => {
    window.location.href = getConfigValue('WAPP_REDIRECT');
  };
 

  // order details items list
  const orderItems =[
    {
      title:'Chilly Powder Premium 500 gm',
      buyingPrice:143,
      qty:10,
      totalAmount:1430,
    },
    {
      title:'Chilly Powder Premium 1000 gm',
      buyingPrice:143,
      qty:10,
      totalAmount:2860,
    },
    {
      title:'Sauce - Red Chilli Premium 200 gm',
      buyingPrice:243,
      qty:10,
      totalAmount:2430,
    },
    {
      title:'Sauce - Red Chilli Premium 50 gm',
      buyingPrice:60,
      qty:10,
      totalAmount:600,
    }
  ]

  // order summary items list
  const orderSummaryLists = [
    {
      title:'Chilly Powder Premium 500 gm',
    },
    {
      title:'Sauce - Red Chilli Premium 200 gm',
    },
    {
      title:'Chicken Masala - Perfect Colour, Smell …',
    },
    {
      title:'Masala - Biryani Pulav, Premium 50 gm',
    },
    {
      title:'Masala - Biryani Pulav, Premium 100 gm',
    }
  ]
  
  //find products
  const findProductLists = [
    {
      title:'Chilly Powder Premium 500 gm',
      packSize:10
    },
    {
      title:'Chilly Powder Premium 200 gm',
      packSize:9
    },
    {
      title:'Sauce - Red Chilli Premium 200 gm',
      packSize:8
    },
    {
      title:'Sauce - Red Chilli Premium 500 gm',
      packSize:10
    },
    {
      title:'Sauce - Red Chilli Premium 100 gm',
      packSize:8
    },
    {
      title:'Chilly Powder Premium 50 gm',
      packSize:9
    },
    {
      title:'Chilly Powder Premium 100 gm',
      packSize:10
    },
  ]

  // Drawer Find Product start
  // const { window } = props;
  const [open, setOpen] = React.useState(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };
  // This is used only for the example
  // const container = window !== undefined ? () => window().document.body : undefined;
// Drawer Find Product end

// find product addtocart button
const [quantity, setQuantity] = useState(0);
  const handleAddToCart = () => {
    setQuantity(1);
  };
  const handleIncrease = () => {
    setQuantity(prevQuantity => prevQuantity + 1);
  };
  const handleDecrease = () => {
    setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 0));
  };

  return (

    // Invoice details start ***
    //   <div className="screen" style={{ background: '#F1F2F4', ...theme.fontConfig.regular,}}>
    //    <div id='header_section' style={{ position:'fixed', top:0, zIndex:9, background:'#589981', width:'100%', height:'52px', color:'white', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0px 16px', margin:'0px', boxSizing:'border-box'}}>
    //     <div style={{display:'flex'}}>
    //        <div><img height={18} src={SVGS.UserProfileIcon} /></div>
    //        <div style={{paddingLeft:'10px', fontSize:'16px', lineHeight:'20px', ...theme.fontConfig.condensedSemiBold}}>Hello, Aditya Pvt. Ltd.</div>
    //     </div>
    //      <div><img src={SVGS.ZoTokLogo} /></div>
    //    </div>
    //    <div id='invoicedetails_main_section' style={{width:'100%', height:'100%', padding:'0px 16px', margin:'52px 0 52px', boxSizing:'border-box'}}>
    //        <div id='orderdetails_top' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0'}}>
    //          <div>
    //            <h3 style={{padding:'0 0 0px', margin:0, fontSize:'20px', color:'#091E42',...theme.fontConfig.condensedSemiBold}}>Invoice details</h3>
    //            <p style={{padding:0, margin:0, fontSize:'12px', color:'#758195'}}>Created on 12 Jan 2024, 11:23 AM</p>
    //          </div>
    //          <div>
    //            <button style={{background:'#D6EAED', borderRadius:'2px', boxShadow:'none', border:'none', padding:'6px 10px', color:'#0067FF', fontSize:'14px',...theme.fontConfig.condensedSemiBold}}>Billed</button>
    //          </div>
    //        </div>
    //        <div id='itemorder_section' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
    //          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'15px', margin:0, boxSizing:'border-box'}}>
    //          <h4 style={{padding:'0px', margin:0, fontSize:'16px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>4 items in the invoice</h4>
    //          <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset', cursor:'pointer', textAlign:'right', width:'auto', color:'#32A7E8', fontSize:'12px', ...theme.fontConfig.condensedSemiBold, background:'none', boxShadow:'none', border:0, padding:0, margin:0}}>Download</Button>
    //          </div>
    //          <div id='congrats_order' style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'12px', color:'#249F6C', background:'#DEF8ED', padding:'10px 15px',...theme.fontConfig.condensedSemiBold}}>
    //            <p style={{padding:0, margin:0}}><img style={{margin:'0px 3px 0 0', position:'relative', top:'2px'}} height={14} src={SVGS.DiscountIcon} />Congratulations!</p>
    //            <p style={{padding:0, margin:0}}>You've got ₹1,000 off by scheme savings!</p>
    //          </div>
    //          <div id='orderdetails_itemlist' style={{padding:'0px', margin:'0px'}}>
    //            {orderItems.map((orderItem) => (
    //           <div key={orderItem.title} style={{borderBottom:'1px solid #F1F2F4', padding:'15px', margin:0}}>
    //                 <h4 style={{padding:'0 0 4px', margin:0, fontSize:'12px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>{orderItem.title}</h4>
    //                 <p id='orderdetails_offer' style={{fontSize:'12px', color:'#249F6C', padding:0, margin:0}}>5% Offer applied!<span style={{color:'#758195', padding:'0 5px', margin:0}}>worth</span>₹429</p>
    //                 <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0 0 0px', margin:0}}>
    //                     <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Buying Price </span>₹{orderItem.buyingPrice}</p>
    //                     <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Qty </span>{orderItem.qty}</p>
    //                     <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Total Amount </span>₹{orderItem.totalAmount}</p>
    //                 </div>
    //           </div>
    //           ))}
    //         </div>
    //       </div>

    //       <div id='invoice_document' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>Invoice document</h4>
    //         <div id='invdocdetails_list' style={{padding:'0px 0', margin:0, fontSize:'12px', color:'#091E42'}}>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', borderBottom:'1px solid #F1F2F4', padding:'0px 15px 10px', margin:'0px 0 15px'}}>
    //             <li style={{display:'flex', justifyContent:'start', alignItems:'center'}}>
    //               <div style={{display:'flex', alignItems:'center'}}><img height={28} src={SVGS.InvoiceFileIcon} /></div>
    //               <div style={{marginLeft:'10px'}}><p style={{padding:0, margin:0}}>INV0003842.pdf</p>
    //               <p style={{padding:0, margin:0, color:'#758195', fontSize:'12px'}}>2 pages <span style={{background:'#999',width:'3px', height:'3px', display:'inline-block', margin:'0 4px'}}></span> 3 MG <span style={{background:'#999',width:'3px', height:'3px', display:'inline-block', margin:'0 4px'}}></span> PDF</p></div>
    //               </li>
    //             <li style={{width:'20%', textAlign:'right'}}><img height={24} src={SVGS.DownloadInvoiceIcon} /></li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 15px 15px', margin:'0px'}}>
    //           <li style={{display:'flex', justifyContent:'start', alignItems:'center'}}>
    //               <div style={{display:'flex', alignItems:'center'}}><img height={28} src={SVGS.InvoiceFileIcon} /></div>
    //               <div style={{marginLeft:'10px'}}><p style={{padding:0, margin:0}}>INV0003842.pdf</p>
    //               <p style={{padding:0, margin:0, color:'#758195', fontSize:'12px'}}>2 pages <span style={{background:'#999',width:'3px', height:'3px', display:'inline-block', margin:'0 4px'}}></span> 3 MG <span style={{background:'#999',width:'3px', height:'3px', display:'inline-block', margin:'0 4px'}}></span> PDF</p></div>
    //               </li>
    //             <li style={{width:'20%',textAlign:'right'}}><img height={24} src={SVGS.DownloadInvoiceIcon} /></li>
    //           </ul>
    //         </div>
    //       </div>

    //       <div id='invoice_details' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Invoice details</h4>
    //         <div id='inviocedetails_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li>SKU Count</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'58%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right'}}>04</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>Invoice Amount</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
    //             <li style={{width:'20%',textAlign:'right', ...theme.fontConfig.condensedSemiBold}}>₹20,854</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', color:'#2ABB7F', margin:'0px',...theme.fontConfig.condensedSemiBold}}>
    //             <li>Amount Paid</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'45%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right'}}>₹19,854</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li style={{color:'#DA9100', ...theme.fontConfig.condensedSemiBold}}>Balance Amount</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right', color:'#DA9100', ...theme.fontConfig.condensedSemiBold}}>₹1000</li>
    //           </ul>
              
    //         </div>
    //       </div>

    //       <div id='invoice_summary' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42',borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Invoice Summary</h4>
    //         <div id='invoicesummary_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Due Date</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>April 11, 2024</li>
    //           </ul>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Invoice Number</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>INV8384000</li>
    //           </ul>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Payment Id</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>xxxx2382322</li>
    //           </ul>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Order Invoiced</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>INV8384000</li>
    //           </ul>
    //         </div>
    //       </div>

          

    //   </div>
    //   <div id='bottom_invoice_section' style={{ position:'fixed', bottom:0, zIndex:9, width:'100%', height:'45px', padding:'0px', margin:'0px'}}>
    //          <button style={{color:'#fff',fontSize:'16px', ...theme.fontConfig.condensedSemiBold, textAlign:'center', background:'#000', border:'0px', width:'100%', lineHeight:'45px'}}>Pay ₹1000</button>
    //   </div>
    // </div>
    // Invoice details end ***
    
    // *** Order Summary Start *** 
    // <div className="screen" style={{ background: '#F1F2F4', ...theme.fontConfig.regular,}}>
    //   <div id='header_section' style={{ position:'fixed', top:0, zIndex:9, background:'#589981', width:'100%', height:'52px', color:'white', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0px 16px', margin:'0px', boxSizing:'border-box'}}>
    //    <div style={{display:'flex'}}>
    //       <div><img height={18} src={SVGS.UserProfileIcon} /></div>
    //       <div style={{paddingLeft:'10px', fontSize:'16px', lineHeight:'20px', ...theme.fontConfig.condensedSemiBold}}>Hello, Aditya Pvt. Ltd.</div>
    //    </div>
    //     <div><img src={SVGS.ZoTokLogo} /></div>
    //   </div>
    //   <div id='ordersummary_main_section' style={{width:'100%', height:'100%', padding:'0px 16px', margin:'52px 0 45px', boxSizing:'border-box'}}>
    //       <div id='ordersummary_top' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 0'}}>
    //         <div>
    //           <h3 style={{padding:'0 0 0px', margin:0, fontSize:'20px', color:'#091E42',...theme.fontConfig.condensedSemiBold}}>Order summary</h3>
    //           <p style={{padding:0, margin:0, fontSize:'12px', color:'#758195'}}>Created on 12 Jan 2024, 11:23 AM</p>
    //         </div>
    //         <div>
    //           <button style={{background:'#EAEAEA', borderRadius:'2px', boxShadow:'none', border:'none', padding:'6px 10px', color:'#555555', fontSize:'14px',...theme.fontConfig.condensedSemiBold}}>Draft</button>
    //         </div>
    //       </div>

    //       <div id='search_section' style={{background:'#fff', borderRadius:'8px', padding:0, margin:'0 0 12px',}}>
    //           <div style={{height:'37px', display:'flex', justifyContent:'start', alignItems:'center', gap:'5px', padding:'0 15px'}}>
    //             <p style={{padding:0, margin:0}}><img height={20} width={20} src={SVGS.SearchIconOrder} /></p>
    //             <input style={{border:0, fontSize:'16px', color:'#B3B9C4'}} type='text' placeholder='Search products to add' />
    //           </div>
    //       </div>

    //       <div id='itemorder_section' style={{background:'#fff', borderRadius:'8px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>5 items in the order</h4>
    //         <div id='ordersummary_itemlist' style={{padding:'0px', margin:'0px'}}>
    //           {orderSummaryLists.map((orderSummaryList) => (
    //           <div key={orderSummaryList.title} style={{borderBottom:'1px solid #F1F2F4', padding:'15px', margin:0, display:'flex', justifyContent:'space-between', alignItems:'center', gap:'6px'}}>
    //                 <div>
    //                   <h4 style={{padding:'0 0 4px', margin:0, fontSize:'12px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>{orderSummaryList.title}</h4>
    //                   <p style={{fontSize:'10px', color:'#664400', padding:0, margin:0}}><img style={{padding:'0 4px 0 0'}} src={SVGS.ErrorIcon} height={10} width={10} />Price available on order confirmation</p>
    //                 </div>
    //                 <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:'10px'}}>
    //                   <div>
    //                   <Box sx={{ textAlign: 'center',}}>
    //                     <Button style={{width:'16px', minWidth:'16px'}} onClick={toggleDrawer(true)}><img height={16} width={16} src={SVGS.Replace} /></Button>
    //                   </Box>
    //                   </div>
    //                   <div style={{border:'1px solid #000', borderRadius:'16px', display:'flex', justifyContent:'center', alignItems:'center', gap:'5px', padding:'0px', width:'80px', height:'28px', lineHeight:'28px'}}>
    //                     <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset', cursor:'pointer', textAlign:'center', width:'14px', height:'28px', lineHeight:'32px', background:'none', boxShadow:'none', border:0, padding:0, margin:0}}><img height={16} width={16} src={SVGS.MinusIcon} /></Button>
    //                     <span style={{margin:'0px', width:'24px', padding:0, textAlign:'center'}}>10</span>
    //                     <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset', cursor:'pointer', textAlign:'center', width:'14px', height:'28px', lineHeight:'32px', background:'none', boxShadow:'none', border:0, padding:0, margin:0}}><img height={16} width={12} src={SVGS.PlusIcon} /></Button>
                      
    //                   </div>
    //                 </div>
    //           </div>
    //           ))}
    //         </div>
    //       </div>
    //       <div id='findproduct_drawer'>
            
    //           {open && (
    //             <Global
    //               styles={{
    //                 '.MuiDrawer-root > .MuiPaper-root': {
    //                   height: `calc(94% - 100px)`,
    //                   overflow: 'visible', ...theme.fontConfig.regular
    //                 },
    //               }}
    //             />
    //           )}
              
    //           <SwipeableDrawer
    //             anchor="bottom"
    //             open={open}
    //             onClose={toggleDrawer(false)}
    //             onOpen={toggleDrawer(true)}
    //             swipeAreaWidth={drawerBleeding}
    //             disableSwipeToOpen={false}
    //             ModalProps={{
    //               keepMounted: true,
    //             }}
    //           >
    //             <StyledBox
    //               sx={{
    //                 position: 'absolute',
    //                 top: '-100px',
    //                 borderTopLeftRadius: 24,
    //                 borderTopRightRadius: 24,
    //                 visibility: 'visible',
    //                 right: 0,
    //                 left: 0,
    //                 ...theme.fontConfig.regular
    //               }}
    //             >
    //               <Puller />
    //               <Typography component='div' sx={{ padding:'20px 16px 10px', color: 'text.secondary', ...theme.fontConfig.regular }}>
    //                 <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
    //                   <h3 style={{fontSize:'18px', color:'#091E42', ...theme.fontConfig.condensedSemiBold, padding:0, margin:0,}}>Find Product</h3>
    //                   <Button style={{width:'auto', minWidth:'auto', textTransform:'capitalize', textAlign:'right', ...theme.fontConfig.condensedSemiBold, fontSize:'16px', color:'#32A7E8', padding:0, margin:0,}} onClick={toggleDrawer(false)}>Close</Button>
    //                 </div>
    //                 <div id='find_search_section' style={{background:'#fff', borderRadius:'8px', padding:0, margin:'10px 0px 5px',}}>
    //                 <div style={{height:'37px', display:'flex', justifyContent:'start', alignItems:'center', gap:'5px', padding:'0 10px', border:'1px solid #DCDFE4', borderRadius:'8px'}}>
    //                   <p style={{padding:0, margin:0}}><img height={20} width={20} src={SVGS.SearchIconOrder} /></p>
    //                   <input style={{border:0, fontSize:'16px', color:'#B3B9C4'}} type='text' placeholder='Search products to add' />
    //                 </div>
    //                 </div>
    //               </Typography>
                  
    //             </StyledBox>
    //             <StyledBox
    //               sx={{
    //                 px: '16px',
    //                 pb: '20px',
    //                 height: '100%',
    //                 overflow: 'auto',
    //                 ...theme.fontConfig.regular,
    //                 background: '#F1F2F4',
    //                 mt:'0px'
    //               }}
    //             >
    //               <div id='findproduct_itemlist' style={{margin:'28px 0 0'}}>
    //               {findProductLists.map((findProductList) => (
    //               <div key={findProductList.title} style={{ background:'#fff', borderRadius:'12px', border:'1px solid #DCDFE4', padding:'15px', margin:'0 0 8px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:'6px'}}>
    //                     <div>
    //                     <div style={{background:'#E8D6FE', padding:'2px', margin:'0 0 4px', width:'112px', display:'flex', justifyContent:'center', alignItems:'center', gap:'5px', borderRadius:'2px'}}><img height={10} src={SVGS.DiscountIconFindProduct} /><span style={{fontSize:'10px', color:'#8C3CFF', ...theme.fontConfig.condensedSemiBold}}>BUY 60 QTY, 5% OFF</span></div>
    //                       <h4 style={{padding:'0 0 10px', margin:0, fontSize:'14px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>{findProductList.title}</h4>
    //                       <p style={{padding:'0 0 4px', margin:0, fontSize:'14px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}><span style={{fontSize:'12px', color:'#758195', display:'block'}}>Pack Size</span>{findProductList.packSize}</p>
    //                     </div>
    //                     <div style={{border:'1px solid #000', borderRadius:'16px', width:'100px', height:'32px', ...theme.fontConfig.condensedSemiBold,}}>
    //                     {quantity === 0 ? (
    //                       <Button disableRipple disableFocusRipple disableElevation sx={{ all:'unset', cursor:'pointer', textAlign:'center', background:'none', border:'0px', boxShadow:'none', width:'100px', height:'32px', lineHeight:'32px', color:'#000', fontSize:'16px', fontFamily: `${theme.fontConfig.condensedSemiBold} !important`, padding:'0px', margin:'0px'}} onClick={handleAddToCart}>ADD</Button>
    //                     ) : (
    //                       <div style={{display:'flex', justifyContent:'center', alignItems:'center', width:'100px', height:'32px'}}>
    //                         <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset', cursor:'pointer', textAlign:'center', width:'20px', height:'32px', background:'none', boxShadow:'none', border:0, padding:0, margin:0}} onClick={handleDecrease}><img height={16} width={16} src={SVGS.MinusIcon} /></Button>
    //                         <span style={{margin:'0px', width:'32px', padding:0, textAlign:'center'}}>{quantity}</span>
    //                         <Button disableRipple disableFocusRipple disableElevation sx={{all:'unset', cursor:'pointer', textAlign:'center', width:'20px', height:'32px', background:'none', boxShadow:'none', border:0, padding:0, margin:0}} onClick={handleIncrease}><img height={16} width={12} src={SVGS.PlusIcon} /></Button>
    //                       </div>
    //                     )}
    //                     </div>
                      
    //               </div>
    //               ))}
    //               </div>
                
    //             </StyledBox>
    //           </SwipeableDrawer>
    //       </div>

    //       <div id='bill_details' style={{background:'#fff', borderRadius:'8px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Bill details</h4>
    //         <div id='billdetails_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li>SKU Count</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'58%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right'}}>04</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li>Order Amount</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
    //             <li style={{width:'20%',textAlign:'right'}}>₹20,854</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', color:'#2ABB7F', margin:'0px',...theme.fontConfig.condensedSemiBold}}>
    //             <li>Scheme Savings</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'45%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right'}}>- ₹1,000</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li>Gross Amount</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
    //             <li style={{width:'20%', textAlign:'right'}}>₹19,854</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
    //             <li>GST Tax</li>
    //             <li style={{borderBottom:'1px dashed #acacac', width:'60%', height:'1px'}}></li>
    //             <li style={{color:'#DD360C', width:'20%', textAlign:'right'}}>+ ₹1,000</li>
    //           </ul>
    //           <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'15px 0 15px', margin:'10px 0 0', fontWeight:'bold',borderTop:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>
    //             <li>Net Order Amount</li>
    //             <li style={{textAlign:'right'}}>₹20,854</li>
    //           </ul>
    //         </div>
    //       </div>

    //       <div id='order_summary' style={{background:'#fff', borderRadius:'8px', padding:0, margin:'0 0 10px',}}>
    //         <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42',borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Order Summary</h4>
    //         <div id='ordersummary_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Order Id</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>322563030588</li>
    //           </ul>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Invoice Id</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>INVB5283126</li>
    //           </ul>
    //           <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
    //             <li style={{color:'#758195', padding:'0 0 4px'}}>Payment Id</li>
    //             <li style={{...theme.fontConfig.condensedSemiBold}}>765038728503717436</li>
    //           </ul>
    //         </div>
    //       </div>

    //   </div>
      
    //   <div id='bottom_sendorder_section' style={{ position:'fixed', bottom:0, zIndex:9, width:'100%', height:'45px', padding:'0px', margin:'0px'}}>
    //       <button style={{color:'#fff',fontSize:'16px', ...theme.fontConfig.condensedSemiBold, textAlign:'center', background:'#000', border:'0px', width:'100%', lineHeight:'45px'}}>Send Order</button>
    //   </div>
           
    // </div>
    // *** Order Summary End*** 

    // *** Order Details Start ***
    <div className="screen" style={{ background: '#F1F2F4', ...theme.fontConfig.regular,}}>
      <div id='header_section' style={{ position:'fixed', top:0, zIndex:9, background:'#589981', width:'100%', height:'52px', color:'white', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0px 16px', margin:'0px', boxSizing:'border-box'}}>
       <div style={{display:'flex'}}>
          <div><img height={18} src={SVGS.UserProfileIcon} /></div>
          <div style={{paddingLeft:'10px', fontSize:'16px', lineHeight:'20px', ...theme.fontConfig.condensedSemiBold}}>Hello, Aditya Pvt. Ltd.</div>
       </div>
        <div><img src={SVGS.ZoTokLogo} /></div>
      </div>
      <div id='orderdetails_main_section' style={{width:'100%', height:'100%', padding:'0px 16px', margin:'52px 0 0', boxSizing:'border-box'}}>
          <div id='orderdetails_top' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0'}}>
            <div>
              <h3 style={{padding:'0 0 0px', margin:0, fontSize:'20px', color:'#091E42',...theme.fontConfig.condensedSemiBold}}>Order details</h3>
              <p style={{padding:0, margin:0, fontSize:'12px', color:'#758195'}}>Created on 12 Jan 2024, 11:23 AM</p>
            </div>
            <div>
              <button style={{background:'#D6EAED', cursor:'pointer', borderRadius:'2px', boxShadow:'none', border:'none', padding:'6px 10px', color:'#0067FF', fontSize:'14px',...theme.fontConfig.condensedSemiBold}}>Submitted</button>
            </div>
          </div>
          <div id='itemorder_section' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
            <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>4 items in the order</h4>
            <div id='congrats_order' style={{display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:'12px', color:'#249F6C', background:'#DEF8ED', padding:'10px 15px',...theme.fontConfig.condensedSemiBold}}>
              <p style={{padding:0, margin:0}}><img style={{margin:'0px 3px 0 0', position:'relative', top:'2px'}} height={14} src={SVGS.DiscountIcon} />Congratulations!</p>
              <p style={{padding:0, margin:0}}>You've got ₹1,000 off by scheme savings!</p>
            </div>
            <div id='orderdetails_itemlist' style={{padding:'0px', margin:'0px'}}>
              {orderItems.map((orderItem) => (
              <div key={orderItem.title} style={{borderBottom:'1px solid #F1F2F4', padding:'15px', margin:0}}>
                    <h4 style={{padding:'0 0 4px', margin:0, fontSize:'12px', color:'#091E42', ...theme.fontConfig.condensedSemiBold}}>{orderItem.title}</h4>
                    <p id='orderdetails_offer' style={{fontSize:'12px', color:'#249F6C', padding:0, margin:0}}>5% Offer applied!<span style={{color:'#758195', padding:'0 5px', margin:0}}>worth</span>₹429</p>
                    <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0 0 0px', margin:0}}>
                        <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Buying Price </span>₹{orderItem.buyingPrice}</p>
                        <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Qty </span>{orderItem.qty}</p>
                        <p style={{padding:0, margin:0, fontSize:'12px',fontWeight:'normal',...theme.fontConfig.condensedSemiBold}}><span style={{color:'#758195',...theme.fontConfig.regular}}>Total Amount </span>₹{orderItem.totalAmount}</p>
                    </div>
              </div>
              ))}
            </div>
          </div>

          <div id='bill_details' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
            <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42', borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Bill details</h4>
            <div id='billdetails_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
                <li>SKU Count</li>
                <li style={{borderBottom:'1px dashed #acacac', width:'58%', height:'1px'}}></li>
                <li style={{width:'20%', textAlign:'right'}}>04</li>
              </ul>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
                <li>Order Amount</li>
                <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
                <li style={{width:'20%',textAlign:'right'}}>₹20,854</li>
              </ul>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', color:'#2ABB7F', margin:'0px',...theme.fontConfig.condensedSemiBold}}>
                <li>Scheme Savings</li>
                <li style={{borderBottom:'1px dashed #acacac', width:'45%', height:'1px'}}></li>
                <li style={{width:'20%', textAlign:'right'}}>- ₹1,000</li>
              </ul>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
                <li>Gross Amount</li>
                <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
                <li style={{width:'20%', textAlign:'right'}}>₹19,854</li>
              </ul>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'0px 0 10px', margin:'0px'}}>
                <li>GST Tax</li>
                <li style={{borderBottom:'1px dashed #acacac', width:'60%', height:'1px'}}></li>
                <li style={{color:'#DD360C', width:'20%', textAlign:'right'}}>+ ₹1,000</li>
              </ul>
              <ul style={{display:'flex', justifyContent:'space-between', alignItems:'center', listStyle:'none', padding:'15px 0 15px', margin:'10px 0 0', fontWeight:'bold',borderTop:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>
                <li>Net Order Amount</li>
                <li style={{textAlign:'right'}}>₹20,854</li>
              </ul>
            </div>
          </div>

          <div id='order_summary' style={{background:'#fff', borderRadius:'12px', padding:0, margin:'0 0 10px',}}>
            <h4 style={{padding:'15px', margin:0, fontSize:'16px', color:'#091E42',borderBottom:'1px solid #F1F2F4', ...theme.fontConfig.condensedSemiBold}}>Order Summary</h4>
            <div id='ordersummary_list' style={{padding:'15px', margin:0, fontSize:'12px', color:'#091E42'}}>
              <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
                <li style={{color:'#758195', padding:'0 0 4px'}}>Order Id</li>
                <li style={{...theme.fontConfig.condensedSemiBold}}>322563030588</li>
              </ul>
              <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
                <li style={{color:'#758195', padding:'0 0 4px'}}>Invoice Id</li>
                <li style={{...theme.fontConfig.condensedSemiBold}}>INVB5283126</li>
              </ul>
              <ul style={{listStyle:'none', padding:'0px 0 15px', margin:'0px'}}>
                <li style={{color:'#758195', padding:'0 0 4px'}}>Payment Id</li>
                <li style={{...theme.fontConfig.condensedSemiBold}}>765038728503717436</li>
              </ul>
            </div>
          </div>

      </div>
    </div>
    // *** Order Details End ***

    // Old code ********
    // <div
    //   className="screen"
    //   style={{ background: colors.cultured.color, height }}
    // >
    //   {showLoader ? (
    //     <LoadingSpinner />
    //   ) : data?.status === OrderStatusEnum.ADDING_ITEMS ? (
    //     <OrderEditView
    //       orderData={data}
    //       getOrder={getOrder}
    //       isEdit={isEdit}
    //       setIsEdit={setIsEdit}
    //     />
    //   ) : (
    //     <OrderDetailsView orderData={data} />
    //   )}
    //   {data?.status === OrderStatusEnum.ADDING_ITEMS && (
    //     <Button
    //       variant={'plain'}
    //       text={'Send Order'}
    //       disabled={isEdit}
    //       plainColor={
    //         isEdit ? theme.disabledButton.background : theme.secondary
    //       }
    //       style={styles.button}
    //       textStyle={[
    //         theme.fontConfig.bold,
    //         styles.buttonText,
    //         {
    //           color: isEdit ? theme.disabledButton.text : colors.white.color,
    //         },
    //       ]}
    //       onPress={onConfirm}
    //     />
    //   )}
    //   {/* <ToastComponent onDismiss={onDismiss} /> */}
    // </div>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 18,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  buttonText: { fontSize: 16, textAlign: 'center' },
});
