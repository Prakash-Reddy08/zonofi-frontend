import React from 'react';
import { useCustomersUpload } from '../hooks/useCustomerUpload';
import { DrawerWrapperNew, DualButton, GetString } from '@zonofi/zo-components';
import { CampaignHeader } from '../sections/header';
import { CampaignActionType, CampaignCustomer } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  Strings,
  TableSkeleton,
  WarningModal,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { getConfigValue } from '@zonofi/common';
import { EmptyView } from '@zonofi/commerce-design-system';
import { CustomerUploadFooter } from '../sections/upload-footer';
import './campaign-customers-upload-drawer.scss';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

interface CampaignCustomerUploadProps {
  open: boolean;
  onClose: () => void;
  setActionType?: React.Dispatch<React.SetStateAction<CampaignActionType>>;
  campaignData: CampaignDataProps;
  setParsedCustomerData: React.Dispatch<
    React.SetStateAction<CampaignCustomer[]>
  >;
  onChangeCampaign: (key: string, val: any) => void;
}

export const CampaignCustomerUploadDrawer: React.FC<
  CampaignCustomerUploadProps
> = ({
  open,
  onClose,
  setActionType,
  campaignData,
  setParsedCustomerData,
  onChangeCampaign,
}) => {
  const {
    parsedColumns,
    openFileSelector,
    fileUploaded,
    error,
    fileSize,
    fileData,
    isUploadDisabled,
    isParseLoading,
    cancelUpload,
    uploadCustomers,
    theme,
    columnData,
    isFileParsed,
    warningModal,
    setWarningModal,
    onChange,
    selectedColumn,
    mapCustomers,
  } = useCustomersUpload({
    campaignData,
    setParsedCustomerData,
    onClose,
    onChangeCampaign,
  });
  const textStyle = {
    color: theme.text.primary,
  };

  return (
    <>
      <DrawerWrapperNew
        width="auto"
        open={open}
        onClose={() => {}}
        variant="default"
      >
        <div className="campaign-customer-upload-drawer campaign-customer-upload-drawer">
          <CampaignHeader
            onClose={() => {
              onClose();
            }}
            actionType={CampaignActionType.UPLOAD_CUSTOMER}
            fileData={fileData}
            fileSize={fileSize}
            setActionType={setActionType}
            isFileParsed={isFileParsed}
            setWarningModal={setWarningModal}
          />
          {isFileParsed || isParseLoading ? (
            isParseLoading ? (
              <div style={{ height: '100vh', display: 'flex' }}>
                <TableSkeleton columnCount={3} />
              </div>
            ) : _.isEmpty(columnData?.previewData) ? (
              <EmptyView header={'Customers not found'} />
            ) : (
              <div
                style={{ margin: '12px 16px', borderRadius: 8, height: '88%' }}
              >
                <AllInclusiveTable
                  columns={parsedColumns}
                  data={columnData?.previewData ?? []}
                  overrideCellWidth={true}
                  customStyles={{
                    borderTop: '1px solid #EEEFF2',
                    borderBottom: '1px solid #EEEFF2',
                  }}
                />
              </div>
            )
          ) : (
            <div className="campaign-customer-upload-drawer-view">
              <div className="campaign-customer-upload-drawer-view-content-container">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                  }}
                >
                  <img
                    src={SHARED_SVGS.InfoIcon}
                    style={{
                      ...globalStyles.mR6,
                      ...globalStyles.mT2,
                      height: 20,
                    }}
                  />
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                    }}
                  >
                    <GetString
                      text="Instructions"
                      fontSize="14px"
                      fontStyle="semibold"
                    />

                    <>
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                        }}
                      >
                        <div
                          style={{
                            fontSize: '14px',
                            ...theme.fontConfig.regular,
                          }}
                        >
                       Download the customers CSV file format here. Download CSV
                        </div>

                        <span
                          style={{
                            color: '#33A7E8',
                            fontSize: '14px',
                            ...theme.fontConfig.regular,
                            marginLeft: '3px',
                            fontFamily: theme.fontConfig.semiBold.fontFamily,
                            cursor: 'pointer',
                            textDecoration: 'underline',
                          }}
                          onClick={() => {
                            const customer_sample_file_url =
                              getConfigValue(
                                'BULK_UPLOAD_SAMPLE_FILE_URL_CUSTOMERS'
                              ) || '';
                            window.open(customer_sample_file_url, '_blank');
                          }}
                        >
                          Download CSV
                        </span>
                        <div style={{
                            fontSize: '14px',
                            ...theme.fontConfig.regular,
                          }}>
                        or use your own file.
                        </div>
                      </div>


                      <div
                        style={{
                          fontSize: '14px',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        2. Uploading customers should have customer name and
                        firm name
                      </div>

                      <div
                        style={{
                          fontSize: '14px',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        3. Once the file is uploaded and processed, the
                        customers will be automatically added to your selection
                      </div>
                    </>
                  </div>
                </div>
              </div>

              <>
                {fileUploaded ? (
                  <div
                    style={{
                      backgroundColor: '#33A7E814',
                      marginBottom: '20px',
                      borderRadius: '3px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      width: '49%',
                      border: '2px dashed rgb(213, 219, 232)',
                      padding: '16px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '24px',
                        color: textStyle.color,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: '10px',
                      }}
                    >
                      <Icon
                        type="antdesign"
                        name="file1"
                        color={textStyle.color}
                        size={24}
                        style={{
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: 10,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        ...textStyle,
                        ...theme.fontConfig.regular,
                        fontSize: '14px',
                        marginBottom: '10px',
                        textAlign: 'center',
                      }}
                    >
                      {fileData?.fileName}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginBottom: '10px',
                      }}
                    >
                      <div
                        style={{
                          marginRight: '5px',
                          ...theme.fontConfig.regular,
                        }}
                      >
                        {`${fileSize.size} ${fileSize.unit} - `}
                      </div>
                      <div
                        style={{
                          ...theme.fontConfig.regular,
                          color: !_.isEmpty(error)
                            ? theme.status.danger
                            : theme.status.success,
                        }}
                      >
                        {!_.isEmpty(error) ? error : `Uploaded`}
                      </div>
                    </div>
                    {!_.isEmpty(error) ? (
                      <div
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: colors.steelBlue.color,
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'center',
                        }}
                        onClick={() => cancelUpload()}
                      >
                        Reupload File
                      </div>
                    ) : (
                      <div
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: theme.status.danger,
                          fontSize: '14px',
                          cursor: 'pointer',
                          textAlign: 'center',
                        }}
                        onClick={() => {
                          cancelUpload();
                        }}
                      >
                        Cancel Upload
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      backgroundColor: '#33A7E814',
                      height: '15vh',
                      marginBottom: '20px',
                      borderRadius: '3px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      padding: '16px',
                      width: '49%',
                      border: '2px dashed rgb(213, 219, 232)',
                    }}
                    onClick={openFileSelector}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        marginBottom: '10px',
                      }}
                    >
                      <img src={SHARED_SVGS.FileUpload} />
                      <div
                        style={{
                          ...textStyle,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                        }}
                      >
                        Click here to upload file
                      </div>
                    </div>
                    <div
                      style={{
                        color: '#8C8C8C',
                        ...theme.fontConfig.regular,
                        textAlign: 'center',
                      }}
                    >
                      {Strings.UPLOAD_CSV_FILE_TYPES}
                    </div>
                  </div>
                )}

                <DualButton
                  primary={{
                    text: `${'Upload'}`,
                    onClick: () => {
                      uploadCustomers();
                    },
                    disabled: isUploadDisabled,
                    backgroundColor: isUploadDisabled ? '#999' : '#32A7E8',
                    borderRadius: '4px',
                    width: '100%',
                  }}
                  buttonStyles={{ width: '54%' }}
                />
              </>
            </div>
          )}
        </div>
        {isFileParsed && (
          <CustomerUploadFooter
            onChange={onChange}
            selectedColumn={selectedColumn}
            fileCoumn={columnData?.fileCoumn}
            dbColumn={columnData?.dbColumn}
            mapCustomers={mapCustomers}
            isParseLoading={isParseLoading}
          />
        )}

        <WarningModal
          open={warningModal}
          onClose={() => setWarningModal(false)}
          heading={'Discard Customer Upload'}
          content={'All unsaved changes will be lost'}
          primaryButton={{
            text: 'Discard',
            onPress: () => {
              cancelUpload();
              setWarningModal(false);
            },
          }}
          cancelButton={{
            text: 'Cancel',
            onPress: () => setWarningModal(false),
          }}
        />
      </DrawerWrapperNew>
    </>
  );
};
