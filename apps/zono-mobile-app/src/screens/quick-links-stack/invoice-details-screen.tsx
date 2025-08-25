import React from 'react';
import { ScrollView, View } from 'react-native';
import {
  InvoiceInfoCard,
  MoreOptionTootlip,
  OrderedProductsListItem,
  SVGS,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
  useDownloadFile,
} from '@zonofi/zono-app';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';
import {
  ErrorVariants,
  Invoice,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetInvoiceDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';
import { padStart } from 'lodash';
import moment from 'moment';

export const InvoiceDetailsScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceDetailsScreen'>
> = ({ navigation, route }) => {
  const [fetchInvoiceDetails, invoiceDetailsRes] =
    useLazyGetInvoiceDetailsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [moreOptionsOpen, setMoreOptionsOpen] = React.useState(false);
  const [selectedDocUrl, setSelectedDocUrl] = React.useState<string>('');

  const { downloadFile } = useDownloadFile({
    downloadFormat: 'pdf',
    onClose: () => {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SOMETHING_WENT_WRONG,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        }),
      );
    },
    onSuccess: () => {
      setMoreOptionsOpen(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.SUCCESS_DOWNLOAD,
          responseStatus: 'Success',
          type: ErrorVariants.SUCCESS,
        }),
      );
    },
    skipFileCheck: true,
  });

  const moreOptionActionItems = [
    {
      text: Strings.DOWNLOAD,
      onPress: () => {
        const fileName = `invoice-${
          invoiceDetailsRes?.data?.id
        }-${moment().format('DD-YYYY-MM')}`;

        downloadFile({
          filename: fileName,
          method: 'GET',
          url: String(selectedDocUrl),
          body: null,
        });
      },
      icon: <SVGS.DownloadArrow />,
    },
  ];

  React.useEffect(() => {
    const fetchDetails = async () => {
      const invoiceId = route.params?.id;
      try {
        await fetchInvoiceDetails({
          inviteId: invoiceId,
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        });
      } catch (error) {
        console.error(
          'Error fetching invoice details or uploaded media: ',
          error,
        );
      }
    };

    fetchDetails();
  }, [route.params.id, selectedPrincipal, workspaceId]);

  const invoicedProducts = React.useMemo(
    () => invoiceDetailsRes.data?.lines || [],
    [invoiceDetailsRes],
  );

  React.useEffect(() => {
    if (invoiceDetailsRes.isSuccess && invoiceDetailsRes.data?.docs) {
      const { docs } = invoiceDetailsRes?.data;
      if (docs && Array.isArray(docs) && docs.length > 0) {
        const selectedDoc =
          docs.length > 1
            ? docs.find((doc) => doc?.subtype === 'official')
            : docs[0];

        if (selectedDoc?.url) {
          setSelectedDocUrl(selectedDoc.url);
        }
      }
    }
  }, [invoiceDetailsRes]);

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
                        '0',
                      )
                    : 0,
                ),
              )}
            </Text>
          )}
          {invoicedProducts.map((item, index) => (
            <OrderedProductsListItem
              code={item.sku}
              name={item?.productTitle || '-'}
              pts={Number(item?.PTR || '0')}
              qty={item.orderedQuantity || 0}
              gstPercent={item?.GSTRate || 0}
              linePrice={String(item?.lineTotalWithTax)}
              lineTax={String(item?.taxApplied)}
              lineDiscount={item?.lineDiscount || 0}
              invoicedItems={item?.invoicedQuantity}
              invoicedAmt={Number(item?.lineTotalWithTax)}
            />
          ))}
        </View>
      </ScrollView>

      <MoreOptionTootlip
        showToolTip={moreOptionsOpen}
        onClose={() => {
          setMoreOptionsOpen(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
    </ScreenWrapper>
  );
};
