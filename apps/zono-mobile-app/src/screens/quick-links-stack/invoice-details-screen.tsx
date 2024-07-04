import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  HeaderWithSub,
  ImageZoomModal,
  InvoiceDownloadModal,
  InvoiceInfoCard,
  MoreOptionTootlip,
  OrderedProductsListItem,
  SVGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  titleTruncate,
} from '@zonofi/zono-app';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import React from 'react';
import {
  DocumentResponse,
  Invoice,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  store,
  useLazyGetDocumentsQuery,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';

import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { Divider } from 'react-native-paper';
import { padStart } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const InvoiceDetailsScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceDetailsScreen'>
> = ({ navigation, route }) => {
  const [fetchInvoiceDetails, invoiceDetailsRes] =
    useLazyGetInvoiceDetailsQuery();
  const [getUploadedMedia, getUploadedMediaResponse] =
    useLazyGetDocumentsQuery();
  const selectedPrincipal = getSelectedPrincipalAccount(store.getState());
  const workspaceId = getWorkspaceId(store.getState());
  const [selectedImageUrl, setSelectedImageUrl] = React.useState('');
  const [isZoomModalOpen, setIsZoomModelOpen] = React.useState(false);
  const [isAccordionOpen, setIsAccordionOpen] = React.useState(false);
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
  const toggleAccordion = () => {
    setIsAccordionOpen((prev) => !prev);
  };

  const onCloseZoomModal = () => {
    setIsZoomModelOpen(false);
  };

  const onZoomImage = (url: string) => {
    setSelectedImageUrl(url);
    setIsZoomModelOpen(true);
  };

  React.useEffect(() => {
    const invoiceId = route.params.id;
    fetchInvoiceDetails({
      inviteId: invoiceId,
      workspaceId: selectedPrincipal.principalWorkspaceId || workspaceId,
    });
    getUploadedMedia({
      workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      documentType: 'invoice',
      entityId: invoiceId,
      subType: 'invoice_copy',
    });
  }, [route.params.id, selectedPrincipal, workspaceId, fetchInvoiceDetails]);

  const invoicedProducts = React.useMemo(
    () => invoiceDetailsRes.data?.lines || [],
    [invoiceDetailsRes]
  );

  return (
    <View style={globalStyles.flex1}>
      <TopHeader
        headerText={Strings.INVOICE_DETAILS}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => navigation.goBack()}
        onMenuOptionClick={() => setMoreOptionsOpen(!moreOptionsOpen)}
      />
      <ScrollView>
        {invoiceDetailsRes.isLoading || invoiceDetailsRes.isUninitialized ? (
          <ActivityIndicator size={'large'} />
        ) : (
          <View
            style={[
              globalStyles.borderRd16,
              globalStyles.mH16,
              globalStyles.mV12,
              {
                backgroundColor: colors['lightTheme'].white,
              },
            ]}
          >
            <InvoiceInfoCard item={invoiceDetailsRes.data} />
            {isAccordionOpen && (
              <>
                <Divider style={[globalStyles.divider]} />
                <LRDetailsCard item={invoiceDetailsRes.data} />
              </>
            )}
            <Divider style={[globalStyles.divider]} />
            <TouchableOpacity
              style={[
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.gap8,
                globalStyles.pH16,
                globalStyles.pV16,
              ]}
              onPress={toggleAccordion}
            >
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {isAccordionOpen ? Strings.VIEW_LESS : Strings.VIEW_MORE}
              </Text>
              <Icon
                name={isAccordionOpen ? 'up' : 'down'}
                type="antdesign"
                color={colors['lightTheme'].brandiesBlue}
                size={16}
              />
            </TouchableOpacity>
          </View>
        )}
        {Boolean(getUploadedMediaResponse?.data?.length) && (
          <View style={globalStyles.pH16}>
            <Text
              style={[
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.pV12,
                globalStyles.ttHovesDemiBold10,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {Strings.INVOICE_DOCUMENT.toUpperCase()}
            </Text>
            <View
              style={[
                globalStyles.flexRow,
                globalStyles.flexWrap,
                globalStyles.gap4,
              ]}
            >
              {getUploadedMediaResponse?.data?.map((item) => {
                let fileName = item.url.substring(
                  item.url.lastIndexOf('/') + 1,
                  item.url.indexOf('?')
                );
                const fileExtension = fileName.substring(
                  fileName.lastIndexOf('.') + 1
                );
                fileName = fileName.slice(0, fileName.lastIndexOf('.'));

                return (
                  <TouchableOpacity
                    onPress={() => {
                      if (item.url) onZoomImage(item.url);
                    }}
                    style={[
                      globalStyles.borderWidth1,
                      globalStyles.borderRd12,
                      {
                        borderColor: colors['lightTheme'].textSecondaryGRey,
                      },
                    ]}
                  >
                    <Image
                      source={{ uri: item.url }}
                      style={[
                        globalStyles.borderRdTop12,
                        {
                          width: ACTUAL_WIDTH * 0.34,
                          height: ACTUAL_HEIGHT * 0.12,
                        },
                      ]}
                      resizeMode="stretch"
                    />
                    <View
                      style={[
                        globalStyles.p8,
                        globalStyles.borderRdBottom12,
                        {
                          backgroundColor:
                            colors['lightTheme'].textSecondaryGRey,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium8,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {`${titleTruncate(fileName, 20)}.${fileExtension}`}
                      </Text>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium8,
                          { color: colors['lightTheme'].brandiesBlue },
                        ]}
                      >
                        {Strings.VIEW}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
        <View style={[globalStyles.pH16]}>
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
              gstPercent={0}
              index={index}
              gstPrice={Number(item?.CGSTAmount)}
              orderedAmt={Number(item?.lineTotalWithTax)}
              invoicedAmt={Number(item?.lineTotalWithTax)}
              name={item?.productTitle || '-'}
              pts={Number(item.PTS)}
              qty={item.orderedQuantity}
              invoicedItems={item?.invoicedQuantity}
              lineTax={String(item?.taxApplied)}
              discountedLinePrice={String(item?.ptrDiscAmt || '0')}
              linePrice={String(item?.listPrice)}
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
            invoiceId: invoiceDetailsRes.data?.id,
            invoiceNumber: invoiceDetailsRes.data?.docNumber,
          },
        ]}
        orderNo={invoiceDetailsRes.data?.docNumber}
        summaryFileName={`invoice_${invoiceDetailsRes.data?.id}`}
        variant={'invoice'}
        selectedId={invoiceDetailsRes.data?.id}
        sellerWorkspaceId={
          selectedPrincipal.principalWorkspaceId || workspaceId
        }
      />
    </View>
  );
};

interface LRDetailsProps {
  item: Invoice;
}

const LRDetailsCard: React.FC<LRDetailsProps> = ({ item }) => {
  return (
    <View style={[globalStyles.pH16]}>
      <Text
        style={[
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.pV12,
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {Strings.LR_DETAILS}
      </Text>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <HeaderWithSub header={Strings.LR_NUMBER} sub={item?.LRNumber} />
        <HeaderWithSub
          header={Strings.LR_Date}
          sub={
            item?.LRDate ? moment(item?.LRDate).format('MMMM DD, YYYY') : '-'
          }
        />
        <HeaderWithSub header={Strings.NO_BOXES} sub={'-'} />
      </View>
      <HeaderWithSub header={Strings.GOODS_RECIEVED_ON} sub={'-'} />
      <HeaderWithSub header={Strings.VEHICLE_DETAILS} sub={'-'} />
    </View>
  );
};

interface InvoiceDocumentCardProps {
  data: DocumentResponse[];
  onZoomImage: (url: string) => void;
}
const InvoiceDocumentCard: React.FC<InvoiceDocumentCardProps> = ({
  data,
  onZoomImage,
}) => {
  return (
    <View style={globalStyles.pH16}>
      <Text
        style={[
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.pV12,
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {Strings.INVOICE_DOCUMENT.toUpperCase()}
      </Text>
      <View
        style={[globalStyles.flexRow, globalStyles.flexWrap, globalStyles.gap4]}
      >
        {data?.map((item) => {
          let fileName = item.url.slice(
            item.url.lastIndexOf('/') + 1,
            item.url.indexOf('?')
          );
          const fileExtension = fileName.slice(fileName.lastIndexOf('.') + 1);
          fileName = fileName.slice(0, fileName.lastIndexOf('.'));

          return (
            <TouchableOpacity
              onPress={() => {
                if (item.url) onZoomImage(item.url);
              }}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd12,
                {
                  borderColor: colors['lightTheme'].textSecondaryGRey,
                },
              ]}
            >
              <Image
                source={{ uri: item.url }}
                style={[
                  globalStyles.borderRdTop12,
                  {
                    width: ACTUAL_WIDTH * 0.32,
                    height: ACTUAL_HEIGHT * 0.2,
                  },
                ]}
                resizeMode="stretch"
              />
              <View
                style={[
                  globalStyles.p8,
                  globalStyles.borderRdBottom12,
                  {
                    backgroundColor: colors['lightTheme'].textSecondaryGRey,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium8,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {`${titleTruncate(fileName, 20)}.${fileExtension}`}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium8,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.VIEW}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
