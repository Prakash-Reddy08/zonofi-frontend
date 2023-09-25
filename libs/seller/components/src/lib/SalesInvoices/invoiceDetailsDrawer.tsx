/* eslint-disable-next-line */
import { SVGS } from '@zonofi/commerce-design-system';
import {
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
  useLazyGetCustomerInviteDetailsQuery,
  useLazyDownloadInvoiceDetailsQuery,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  LoadingSpinner,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { getStatus } from './InvoicesList';
import React, { useContext, useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, View, Text, Modal, Image } from 'react-native';
import InvoiceDetails from './invoiceDetails';

export interface Loaders  {
  pdf: boolean;
  message: boolean;
  id: string;
}

export interface InvoiceDetailsDrawer {
  open: boolean;
  closeDrawer: () => void;
  editableView?: boolean;
  selectedId: string;
  inviteId: string;
  handleDownload: (id: string, docNumber: string) => void;
  loaders: Loaders;
  sellerId: string;
}

export const InvoiceDetailsDrawer: React.FC<InvoiceDetailsDrawer> = ({
  open,
  closeDrawer,
  selectedId,
  inviteId,
  handleDownload,
  loaders,
  sellerId
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [getPaymentInvoiceById, response ] = useLazyGetInvoiceDetailsQuery();
  const [getInviteDetails, inviteResponse] = useLazyGetCustomerInviteDetailsQuery();
  const [isHovered, setIsHovered] = useState(false);
  const workspaceId =  useAppSelector(getWorkspaceId)

  React.useEffect(() => {
    if (selectedId?.length > 0) {
      getPaymentInvoiceById({workspaceId: sellerId, inviteId: selectedId})
      getInviteDetails({inviteId})
    }
  },[selectedId])

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={() => {
          closeDrawer();
        }}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
        }}
        overlayOpacity={0.2}
      >
        {response?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
            <View
              style={[styles.flex, { backgroundColor: theme.drawer.header }]}
            >
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingHorizontal: '3%',
                  marginTop: '3%',
                }}
              >
                  <Text
                    style={[
                      {
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.bold.fontFamily,
                        fontSize: 22,
                        display: 'flex',
                        flexDirection: 'row',
                      },
                    ]}
                  >
                    <Text style={{ marginRight: '8px' }}>
                      {response.data?.docNumber ?? ''}
                    </Text>
                    {getStatus(response?.data?.invoiceStatus, theme)}
                  </Text>
                {isHovered ? (
                  <img
                    src={SVGS.HoverActive}
                    onMouseLeave={handlePressOut}
                    onClick={() => closeDrawer()}
                    alt=""
                  />
                ) : (
                  <img
                    src={SVGS.Default}
                    onMouseEnter={handlePressIn}
                    onClick={() => closeDrawer()}
                    alt=''
                  />
                )}
              </View>
            </View>
        )}
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.drawer.background,
            },
          ]}
        >
          <InvoiceDetails
            invoiceDetails={response?.data}
            paymentData={inviteResponse?.data}
            handleDownload={handleDownload}
            loaders={loaders}
          />
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  container: {
    height: '84%',
    width: '100%',
  },
  drawer: {
    width: '35%',
    zIndex: 999999,
    paddingHorizontal: '3%',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  regular: {
    fontSize: 20,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '31vw',
  },
  flex: { flex: 2 },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    borderRadius: 8,
    width: '15vw',
    height: 'auto',
    minHeight: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  borderStyle2: {
    borderRadius: 8,
    minWidth: '15vw',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    flexWrap: 'wrap',
    borderWidth: 1,
    borderColor: '#34353E',
    paddingLeft: '3%',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
});
export default InvoiceDetailsDrawer;
