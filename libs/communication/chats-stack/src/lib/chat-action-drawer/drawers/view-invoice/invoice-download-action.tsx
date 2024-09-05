import React, { useContext, useEffect, useState } from 'react';
import {
  Button,
  CheckListItem,
  CustomPopUp,
  CustomSvg,
  ThemeContext,
  colors,
  InvoiceDownloadType,
  InvoiceSelectedType,
  globalStyles,
} from '@zonofi/shared';

import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { color } from '@mui/system';

export interface SelectedInvoiceIds {
  id: string;
  docNumber: string;
}

interface InvoiceDownloadProps {
  downLoadOptions?: {
    invoiceIds: string[];
    downloadType: string;
    downloadFormat: string;
    includePayment: boolean;
    startDate: string;
    endDate: string;
  };
  docNumber?: string;
  selectedInvoiceIds: SelectedInvoiceIds[];
  fromDetails?: boolean;
}

export const InvoiceDownloadAction: React.FC<InvoiceDownloadProps> = ({
  downLoadOptions,
  docNumber = '',
  selectedInvoiceIds,
  fromDetails = false,
}) => {
  const { theme } = useContext(ThemeContext);
  const [highlight, setHighlight] = useState(false);
  const [includeHeaders, setIncludeHeaders] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [downloadInvoice, downloadInvoiceResponse] =
    useDownloadOrderInvoiceMutation();
  const [selectedId, setSelectedIds] = useState(
    InvoiceSelectedType.WITHOUT_HEADER
  );

  const isDisable = selectedInvoiceIds?.some(
    (x) => x?.id === downLoadOptions?.invoiceIds[0]
  );

  useEffect(() => {
    if (downloadInvoiceResponse?.isSuccess && downloadInvoiceResponse?.data) {
      const blob = new Blob([downloadInvoiceResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceResponse.data]);

  const renderOptions = () => (
    <>
      <div style={{ marginLeft: -7, width: '100%' }}>
        <CheckListItem
          listItem={{
            id: InvoiceSelectedType.WITHOUT_HEADER,
            value: 'Universal CSV without header',
            width: '100%',
            fontSize: 13,
          }}
          onPress={() => {
            setSelectedIds(InvoiceSelectedType.WITHOUT_HEADER);
            setIncludeHeaders(false);
          }}
          selectedIds={[selectedId]}
          showCheckIcon={true}
        />
      </div>
      <div style={{ marginLeft: -7, width: '100%' }}>
        <CheckListItem
          listItem={{
            id: InvoiceSelectedType.WITH_HEADER,
            value: 'Universal CSV with header',
            width: '100%',
            fontSize: 13,
          }}
          onPress={() => {
            setSelectedIds(InvoiceSelectedType.WITH_HEADER);
            setIncludeHeaders(true);
          }}
          selectedIds={[selectedId]}
          showCheckIcon={true}
        />
      </div>
    </>
  );

  const fetchDownload = () => {
    downLoadOptions &&
      downloadInvoice({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          ...downLoadOptions,
          downloadType: InvoiceDownloadType.AIOCD,
          includeHeaders: includeHeaders,
        },
      });
  };

  return (
    <div style={{ cursor: 'pointer' }}>
      <CustomPopUp
        icon={
          <div
            style={{
              paddingTop: 4,
              paddingBottom: 4,
              borderRadius: 5,
              paddingLeft: 8,
              paddingRight: 8,
              borderWidth: 1,
              ...(highlight
                ? theme.filterButton.selected
                : theme.filterButton.unselected),
            }}
          >
            {fromDetails ? (
              downloadInvoiceResponse?.isLoading ? (
                <TailSpin
                  height={40}
                  width={40}
                  color={'#6ABE4D'}
                  strokeWidth={2.6}
                />
              ) : (
                <CustomSvg
                  svg={SVGS.Download}
                  colors={{
                    fill: highlight
                      ? theme.filter.highlight
                      : '#808080',
                  }}
                />
              )
            ) : (
              <img
                src={isDisable ? SVGS.DownloadGrey : SVGS.DownloadBlue}
                style={{
                  height: 17,
                  width: 17,
                }}
                alt=""
              />
            )}
          </div>
        }
        event={fromDetails ? 'hover' : 'click'}
        onOpen={() => setHighlight(true)}
        onClose={() => setHighlight(false)}
        content={
          <div
            style={{
              ...globalStyles.p10,
              backgroundColor: theme.primary,
              padding: 10,
              width: 215,
              paddingRight: 15,
            }}
          >
            {fromDetails ? (
              <>
                <div
                  className=""
                  style={{
                    ...theme.fontConfig.semiBold,
                    color: '#808285',
                    ...globalStyles.mB10,
                    fontSize: 12,
                  }}
                >
                  Download
                </div>
                {renderOptions()}
                <div
                  onClick={() => fetchDownload()}
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumnAlCenter,
                    ...globalStyles.mT12,
                    ...globalStyles.mB12,
                    alignItems: 'center',
                    cursor: 'pointer',
                    backgroundColor: '#33a7e8',
                    padding: '8px 0',
                    borderRadius: '6px',
                  }}
                >
                  {/* <img
                    src={SVGS.DownloadBlue}
                    alt=""
                    style={{
                      width: 16,
                      height: 16,
                      marginRight: 6,
                    }}
                  /> */}
                  <div
                    style={{
                      color: '#FFFFFF',
                      fontSize: '13px',
                      ...theme.fontConfig.regular,
                      fontWeight: 600,
                    }}
                  >
                    Download Invoice Summary
                  </div>
                </div>
              </>
            ) : (
              <>
                <div
                  className="comms-font-size-regular"
                  style={{
                    ...theme.fontConfig.semiBold,
                    textAlign: 'left',
                    ...globalStyles.pB10,
                  }}
                >
                  Invoice Download
                </div>
                {renderOptions()}

                <Button
                  isLoading={downloadInvoiceResponse.isLoading}
                  onPress={() => fetchDownload()}
                  disabled={downloadInvoiceResponse.isLoading}
                  variant={'gradient'}
                  text={'Download'}
                  gradientColors={Object.values(theme.gradientFilter)}
                  plainColor={theme.disabledButton.background}
                  outerStyle={{ marginTop: 8 }}
                  style={{
                    padding: 6,
                    borderRadius: 4,
                    width: 132,
                    alignSelf: 'flex-start',
                    marginLeft: 5,
                  }}
                  textStyle={{
                    ...globalStyles.font12,
                    textAlign: 'center',
                    ...theme.fontConfig.semiBold,
                    color: colors.white.color,
                  }}
                />
              </>
            )}
          </div>
        }
      />
    </div>
  );
};

export default InvoiceDownloadAction;
