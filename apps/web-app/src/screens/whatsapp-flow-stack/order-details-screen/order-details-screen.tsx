import { Button, LoadingSpinner, ThemeContext, colors } from '@zonofi/shared';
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

  return (
    <div className="screen" style={{...theme.fontConfig.regular}}>
      <div id='header_section' style={{background:'#589981', width:'100%', height:'52px', color:'white', display:'flex', justifyContent:'space-between', alignItems:'center', padding:'0px 20px', margin:'0px', boxSizing:'border-box'}}>
       <div style={{display:'flex'}}>
          <div><img height={18} src={SVGS.UserProfileIcon} /></div>
          <div style={{paddingLeft:'10px', fontSize:'16px', ...theme.fontConfig.condensedSemiBold}}>Hello, Aditya Pvt. Ltd.</div>
       </div>
        <div><img src={SVGS.ZoTokLogo} /></div>
      </div>
      <div id='orderdetails_main_section' style={{width:'100%', height:'100%', background:'#f1f1f1', padding:'0px 20px', margin:'0px', boxSizing:'border-box'}}>
          <div id='orderdetails_top' style={{display:'flex', justifyContent:'space-between', alignItems:'center', padding:'20px 0'}}>
            <div>
              <h3 style={{padding:'0 0 5px', margin:0, fontSize:'20px', color:'#091E42',...theme.fontConfig.condensedSemiBold}}>Order Details</h3>
              <p style={{padding:0, margin:0, fontSize:'12px', color:'#758195'}}>Created on 12 Jan 2024, 11:23 AM</p>
            </div>
            <div>
              <button style={{background:'#D6EAED', borderRadius:'2px', boxShadow:'none', border:'none', padding:'6px 10px', color:'#0067FF', fontSize:'14px',...theme.fontConfig.condensedSemiBold}}>Submitted</button>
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
                <li style={{borderBottom:'1px dashed #acacac', width:'50%', height:'1px'}}></li>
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
