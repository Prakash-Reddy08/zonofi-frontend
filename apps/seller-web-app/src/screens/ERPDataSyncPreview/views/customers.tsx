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
import { ERPData } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingStatusTag } from './mapping-status-tag';
import { DropDown } from './drop-down';
import { confirmModalDummyData, dummyCustomers } from '../dummydata';
import './views.scss';
import TextPair from './text-pair';
import { ConfirmationModal } from '@zonofi/commerce-common';
import { useLazyGetBulkImportDataQuery } from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';
import { SVGS } from '@zonofi/seller-components';

interface CustomersProps {
  erpData: ERPData;
  updateErpData: (updatedData: ERPData) => void;
  onSkipStep: () => any;
  onContinue: () => any;
}

export const Customers: React.FC<CustomersProps> = ({
  erpData,
  updateErpData,
  onSkipStep,
  onContinue,
}) => {
  const [params] = useSearchParams();
  const uploadBatchId = params?.get('batchId');
  const { theme } = useContext(ThemeContext);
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

  const getCustomerDetails = (text) => {
    return (
      <div className="products-column-pair">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
        <DropDown
          selectedValue={'Bb Royal Toor Dal - Desi, 1 Kg'}
          options={dummyCustomers.map((option, index) => ({
            id: index.toString(),
            text1: option.name,
            text2: option.phone,
          }))}
        />
      </div>
    );
  };

  const renderCheckbox = (value, disabled, toggleSelection) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={value ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault}
        onClick={toggleSelection}
        style={{ padding: '0px 32px' }}
      />
    );
  };

  const getData = () => {
    return erpData?.customers?.map((item, index) => {
      const toggleSelection = () => {
        updateErpData({
          ...erpData,
          customers: erpData?.customers?.map((val, i) => {
            if (index === i) {
              return {
                ...val,
                updateData: !val?.updateData,
              };
            }
            return val;
          }),
        });
      };
      return {
        sNo: index + 1,
        updateData: renderCheckbox(item?.updateData, false, toggleSelection),
        firmName: getCustomerDetails(item.uploadedFirmName),
        customerId: (
          <TextPair
            firstText={item?.uploadedCustomerId}
            secondText={item?.customerId}
          />
        ),
        phone: (
          <TextPair firstText={item?.uploadedPhone} secondText={item?.phone} />
        ),
        name: (
          <TextPair firstText={item?.uploadedName} secondText={item?.name} />
        ),
        gst: <TextPair firstText={item?.uploadedGst} secondText={item?.gst} />,
        mappingStatus: <MappingStatusTag status={item?.mappingStatus} />,
      };
    });
  };

  const ConfirmModalContent = () => {
    return (
      <div>
        {confirmModalDummyData.map((item) => (
          <div className="erp-confirmation-modal-section">
            <img
              alt="img"
              src={item.img}
              width="14px"
              height="14px"
              style={{
                marginTop: '4px',
                padding: '10px',
                borderRadius: '50%',
                backgroundColor: item.bgColor,
              }}
            />
            <TextPair
              style={{ gap: '4px' }}
              firstText={item.text1}
              textStyle1={{ fontWeight: 600 }}
              secondText={item.text2}
              textStyle2={{ color: '#758195' }}
            />
          </div>
        ))}
      </div>
    );
  };

  const ConfirmModal = () => {
    return (
      <ConfirmationModal
        modalWidth={'38%'}
        confirmTitle="Product sync confirmation!"
        confirmTitleStyle={{
          ...theme.fontConfig.semiBold,
          fontSize: 20,
          color: '#414854',
        }}
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={() => onContinue()}
        confirmMessage={<ConfirmModalContent />}
      />
    );
  };

  useEffect(() => {
    getCustomersListAPI({
      entity: 'CUSTOMER_MASTER',
      uploadBatchId: uploadBatchId,
      pageNo: 1,
      pageSize: 20,
    });
  }, []);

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
      <div className="erp-sync-preview-footer">
        <div></div>
        <div
          className="erp-sync-preview-footer-btns"
          style={theme.fontConfig.semiBold}
        >
          <div className="erp-footer-btn-secondary" onClick={onSkipStep}>
            Skip
          </div>
          <div
            className="erp-footer-btn-primary"
            onClick={() => setOpenConfirmationModal(true)}
          >
            Confirm & Continue
          </div>
        </div>
      </div>
      {/* {ConfirmModal()} */}
      {/* <ConfirmationModal
        modalWidth={'38%'}
        confirmTitle="Product sync confirmation!"
        confirmTitleStyle={{
          ...theme.fontConfig.semiBold,
          fontSize: 20,
          color: '#414854',
        }}
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={() => onContinue()}
        confirmMessage={<ConfirmModalContent />}
      /> */}
      <Modal
        open={true}
        onClickClose={() => setOpenConfirmationModal(false)}
        type={ModalType.MUI}
        modalContent={
          <div className="erp-confirmation-modal">
            <div>
              <img src={Z_SVGS.InfoIcon} />
            </div>
            <span
              className="erp-confirmation-modal-title"
              style={theme.fontConfig.semiBold}
            >
              Customer sync confirmation!
            </span>
            <ConfirmModalContent />
            <div></div>
          </div>
        }
      />
    </>
  );
};
