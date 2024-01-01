import React, { useContext, useEffect, useState } from 'react';
import { Modal, View, Text, Image } from 'react-native';
import Drawer from 'react-modern-drawer';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import {
  useGetOrdersLogsMutation,
  getWorkspaceId,
  useAppSelector,
  OrderLogsTypes,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';

interface OrdersLogsProps {
  open: boolean;
  closeDrawer: () => void;
  orderId: number;
}

export const OrderLogs: React.FC<OrdersLogsProps> = ({
  open,
  closeDrawer,
  orderId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [getAuditLogs, auditLogsResponse] = useGetOrdersLogsMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  useEffect(() => {
    open &&
      getAuditLogs({
        workspaceId,
        orderId,
        action: OrderLogsTypes.UPDATE,
      });
  }, [open]);

  useEffect(() => {
    if (auditLogsResponse?.data && auditLogsResponse?.isSuccess) {
      
      console.log(auditLogsResponse?.data, 'data47')

    }
  }, [auditLogsResponse]);

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        {auditLogsResponse?.isLoading ? (
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <View style={{ height: '100vh' }}>
            <View
              style={[
                {
                  backgroundColor: theme.drawer.header,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  padding: 20,
                  height: 64,
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={{ uri: SVGS.TimeLine }}
                  style={{ height: 30, width: 30, marginRight: 8 }}
                />
                <Text
                  style={{
                    fontFamily: theme.fontConfig.bold.fontFamily,
                    fontSize: 22,
                    color: theme.text.primary,
                  }}
                >
                  Order Log
                </Text>
              </View>
              {isHovered ? (
                <img
                  alt="x"
                  src={SVGS.HoverActive}
                  onMouseLeave={handlePressOut}
                  onClick={() => closeDrawer()}
                  style={{ cursor: 'pointer' }}
                />
              ) : (
                <img
                  alt="x"
                  src={SVGS.Default}
                  onMouseEnter={handlePressIn}
                  onClick={() => closeDrawer()}
                  style={{ cursor: 'pointer' }}
                />
              )}
            </View>
          </View>
        )}
      </Drawer>
    </Modal>
  );
};

export default OrderLogs;
