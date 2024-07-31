import React, { useContext, useEffect, useState } from 'react';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { ERPData, MappingStatusTagType } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingStatusTag } from './mapping-status-tag';
import { DropDown } from './drop-down';
import { confirmModalDummyData, recommendedCustomers } from '../dummydata';
import './views.scss';
import TextPair from './text-pair';
import {
  BulkImportDataRecord,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { CustomerListDrawer } from '@zonofi/commerce-customers-stack';
import Footer from './footer';

interface CustomersProps {
  erpData: ERPData;
  updateErpData: (updatedData: ERPData) => void;
  onSkipStep: () => any;
  onContinue: () => any;
  uploadBatchId: string;
}

export const Customers: React.FC<CustomersProps> = ({
  erpData,
  updateErpData,
  onSkipStep,
  onContinue,
  uploadBatchId,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [openCustomerListDrawer, setOpenCustomerListDrawer] = useState(false);
  // const [customersData, setCustomerData] = useState<BulkImportDataRecord[]>([]);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [getCustomersListAPI, getCustomersListAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const columns = useReactTableCell(
    ERPDataSyncCustomersConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getFirmNameWithDropdown = (text) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
        <DropDown
          master="Customers"
          selectedValue={'Waghmare Masale'}
          onSelectOption={(option) => {
            console.log('selected val: ', option);
          }}
          showViewAll={true}
          onClickViewAll={() => {
            console.log('clicked');
            setOpenCustomerListDrawer(true);
          }}
          options={recommendedCustomers?.map((option, index) => ({
            id: index.toString(),
            text1: option?.name,
            text2: option?.phone,
          }))}
        />
      </div>
    );
  };

  const renderCheckbox = (value, disabled, index) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={value ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault}
        onClick={() => {}} //toggleSelection(index)
        style={{ padding: '0px 32px' }}
      />
    );
  };

  // const toggleSelection = (index: number) => {
  //   setCustomerData((prevData) => {
  //     const newData = [...prevData];
  //     newData[index] = {
  //       ...newData[index],
  //       toBeProcessed: !newData[index].toBeProcessed,
  //     };
  //     return newData;
  //   });
  // };

  const getData = () => {
    return getCustomersListAPIResponse?.data?.records?.map((item, index) => {
      return {
        sNo: index + 1,
        updateData: renderCheckbox(item?.toBeProcessed, false, index),
        firmName: getFirmNameWithDropdown(item.customerDetails_companyName),
        customerId: (
          <TextPair
            firstText={
              item?.distributorCode || item.customerDetails_distributorCode
            }
            secondText={'N/A'}
          />
        ),
        phone: (
          <TextPair
            firstText={item?.phone}
            secondText={item?.phone2 || 'N/A'}
          />
        ),
        name: <TextPair firstText={item?.customerDetails_name} />,
        gst: <TextPair firstText={item?.customerDetails_gstin || 'N/A'} />,
        mappingStatus: (
          <MappingStatusTag
            status={item?.mapping_status as MappingStatusTagType}
          />
        ),
      };
    });
  };

  const ConfirmModalContent = () => {
    return (
      <div className="erp-confirmation-modal-sections">
        {confirmModalDummyData.map((item) => (
          <div className="erp-confirmation-modal-section">
            <img
              alt="img"
              src={item.img}
              width={18}
              height={18}
              style={{
                padding: '6px',
                borderRadius: '50%',
                backgroundColor: item.bgColor,
              }}
            />
            <TextPair
              style={{ gap: '4px' }}
              firstText={item.text1}
              textStyle1={{ fontWeight: 600, color: '#414854' }}
              secondText={item.text2}
              textStyle2={{ color: '#758195' }}
            />
          </div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    getCustomersListAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: 'CUSTOMER_MASTER',
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, []);

  useEffect(() => {
    if (getCustomersListAPIResponse.isSuccess) {
      // setCustomerData(getCustomersListAPIResponse?.data?.records);
    }
  }, [getCustomersListAPIResponse]);

  console.log('openCustomerListDrawer: ', openCustomerListDrawer);

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={[]}
          heading={{
            text: 'Customers',
          }}
          subHeading={{
            text: 'Please map these below customers with the Zotok customers for synchronization and better experience.',
          }}
        />
      </div>
      {getCustomersListAPIResponse?.isFetching ? (
        <TableSkeleton columnCount={5} />
      ) : (
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          overrideCellWidth={true}
          columns={columns}
          data={getData() || []}
          wrapperClassName={'fixActionColumn'}
          showFixedColumnShadow={true}
        />
      )}
      <Footer
        progressBar={{
          percentage: 50,
          totalValue: 20,
          mappedValue: 10,
        }}
        firstButtonText="Skip"
        onClickFirstButton={() => onSkipStep()}
        secondButtonText={'Confirm & Continue'}
        onClickSecondButton={() => setOpenConfirmationModal(true)}
      />
      <CustomerListDrawer
        open={openCustomerListDrawer}
        onClose={() => setOpenCustomerListDrawer(false)}
        headingText="View All Customers"
      />
      <Modal
        open={openConfirmationModal}
        onClickClose={() => setOpenConfirmationModal(false)}
        type={ModalType.MUI}
        customModalStyle={{
          paddingVertical: 40,
          paddingHorizontal: 50,
        }}
        customModalCloseButtonStyle={{ display: 'none' }}
        modalContent={
          <div className="erp-confirmation-modal">
            <div>
              <img src={Z_SVGS.InfoIcon2} />
            </div>
            <span
              className="erp-confirmation-modal-title"
              style={theme.fontConfig.semiBold}
            >
              Customer sync confirmation!
            </span>
            <ConfirmModalContent />
            <div
              className="erp-confirmation-modal-btns"
              style={theme.fontConfig.semiBold}
            >
              <div
                className="erp-footer-btn-secondary"
                onClick={() => setOpenConfirmationModal(false)}
              >
                Cancel
              </div>
              <div className="erp-footer-btn-primary" onClick={onContinue}>
                Confirm
              </div>
            </div>
          </div>
        }
      />
    </>
  );
};
