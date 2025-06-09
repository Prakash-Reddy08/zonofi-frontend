import {
  ImageZoomModal,
  InvoiceDownloadModal,
  InvoiceInfoCard,
  InvoiceMedia,
  MoreOptionTootlip,
  OrderedProductsListItem,
  SVGS,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { ScrollView, View } from 'react-native';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';
import React from 'react';
import {
  Invoice,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';
import { padStart } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const InvoiceDetailsScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceDetailsScreen'>
> = ({ navigation, route }) => {
  const [fetchInvoiceDetails, invoiceDetailsRes] =
    useLazyGetInvoiceDetailsQuery();
  const [getUploadedMedia, getUploadedMediaResponse] =
    useLazyGetDocumentsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedImageUrl, setSelectedImageUrl] = React.useState('');
  const [isZoomModalOpen, setIsZoomModelOpen] = React.useState(false);
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const invoiceDownloadModalRef = React.useRef<BottomSheetModal>(null);
  const moreOptionActionItems = [
    {
      text: Strings.DOWNLOAD,
      onPress: () => {
        setMoreOptionsOpen(false);
        invoiceDownloadModalRef.current?.present();
      },
      icon: <SVGS.DownloadArrow />,
    },
  ];

  const onCloseZoomModal = () => {
    setIsZoomModelOpen(false);
  };

  const onZoomImage = (url: string) => {
    setSelectedImageUrl(url);
    setIsZoomModelOpen(true);
  };

  React.useEffect(() => {
    const fetchDetailsAndMedia = async () => {
      const invoiceId = route.params?.id;
      try {
        await fetchInvoiceDetails({
          inviteId: invoiceId,
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        });

        getUploadedMedia({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          documentType: 'invoice',
          entityId: invoiceId,
          subType: 'invoice_copy',
        });
      } catch (error) {
        console.error(
          'Error fetching invoice details or uploaded media: ',
          error
        );
      }
    };

    fetchDetailsAndMedia();
  }, [route.params.id, selectedPrincipal, workspaceId, fetchInvoiceDetails]);

  const invoicedProducts = React.useMemo(
    () => invoiceDetailsRes.data?.lines || [],
    [invoiceDetailsRes]
  );

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.INVOICE_DETAILS}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => navigation.goBack()}
        onMenuOptionClick={() => setMoreOptionsOpen(!moreOptionsOpen)}
      />
      <ScrollView>
        {invoiceDetailsRes.isLoading || invoiceDetailsRes.isUninitialized ? (
          <ActivityIndicator
            size={'small'}
            style={[globalStyles.mT20]}
            color={colors['lightTheme'].black}
          />
        ) : (
          <View
            style={[
              globalStyles.borderRd16,
              globalStyles.mH16,
              globalStyles.mV12,
            ]}
          >
            <InvoiceInfoCard item={invoiceDetailsRes?.data as Invoice} />
          </View>
        )}
        {Boolean(getUploadedMediaResponse?.data?.length) && (
          <InvoiceMedia
            docs={getUploadedMediaResponse?.data || []}
            onZoomImage={onZoomImage}
          />
        )}
        <View style={[globalStyles.pH12]}>
          {invoicedProducts.length > 0 && (
            <Text
              style={[
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.pT24,
                globalStyles.pB7,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.X_PRODUCTS_INVOICED.replace(
                'X',
                String(
                  invoiceDetailsRes.data?.lines.length !== 0
                    ? padStart(
                        invoiceDetailsRes.data?.lines?.length?.toString(),
                        2,
                        '0'
                      )
                    : 0
                )
              )}
            </Text>
          )}
          {invoicedProducts.map((item, index) => (
            <OrderedProductsListItem
              code={item.sku}
              gstPercent={item?.GSTRate || 0}
              index={index}
              gstPrice={Number(item?.CGSTAmount)}
              orderedAmt={Number(item?.lineTotalWithTax)}
              invoicedAmt={Number(item?.lineTotalWithTax)}
              name={item?.productTitle || '-'}
              pts={Number(item?.PTR || '0')}
              qty={item.orderedQuantity}
              invoicedItems={item?.invoicedQuantity}
              lineTax={String(item?.taxApplied)}
              discountedLinePrice={String(item?.ptrDiscAmt || '0')}
              linePrice={String(item?.lineTotalWithTax)}
            />
          ))}
        </View>
      </ScrollView>
      <ImageZoomModal
        isOpen={isZoomModalOpen}
        onClose={onCloseZoomModal}
        url={selectedImageUrl}
      />
      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
      <InvoiceDownloadModal
        ref={invoiceDownloadModalRef}
        invoices={[
          {
            invoiceId: invoiceDetailsRes.data?.id || '',
            docNumber: invoiceDetailsRes.data?.docNumber || '',
          },
        ]}
      />
    </ScreenWrapper>
  );
};
