import React, { useContext, useEffect, useMemo, useState } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { ERPDataSyncCustomersConfig } from '../configs/customers';
import { ERPData } from '../model';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { MappingStatusTag } from './mapping-status-tag';
import { DropDown } from './drop-down';
import { confirmModalDummyData, optionsArray } from '../dummydata';
import './views.scss';
import TextPair from './text-pair';
import { ConfirmationModal } from '@zonofi/commerce-common';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';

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
  const { theme } = useContext(ThemeContext);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [listCustomers, listCustomersResponse] = useLazyGetCustomerListQuery();

  const columns = useReactTableCell(
    ERPDataSyncCustomersConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const customerOptions = useMemo(() => {
    if (listCustomersResponse?.isSuccess) {
      return listCustomersResponse?.data?.customers?.map((customer, index) => ({
        id: customer?.id,
        text1: customer?.spaceName?.length !== 0 ? customer?.spaceName : '-',
        text2: `+91 ${customer?.phone?.substring(2)}`,
      }));
    }
    return optionsArray.map((option, index) => ({
      id: index?.toString(),
      text1: option.name,
      text2: option.phone,
    }));
  }, [listCustomersResponse]);

  const getCustomerDetails = (text) => {
    return (
      <div className="products-column-pair">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
        <DropDown
          selectedValue={'Bb Royal Toor Dal - Desi, 1 Kg'}
          options={customerOptions}
        />
      </div>
    );
  };

  const renderCheckbox = (value, disabled, toggleSelection) => {
    if (value) {
      return (
        <img
          alt="checkbox"
          className="erp-sync-checkbox"
          src={SHARED_SVGS.CheckBoxZonoBlue}
          onClick={toggleSelection}
        />
      );
    }
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={SHARED_SVGS.CheckBoxDefault}
        onClick={toggleSelection}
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
      <div className="modal-main-con">
        {confirmModalDummyData.map((item) => (
          <div className="modal-second-con">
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
    listCustomers({
      workspaceId,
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
      <AllInclusiveTable
        columns={columns}
        data={getData() || []}
        wrapperClassName={'fixActionColumn'}
      />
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
      {ConfirmModal()}
    </>
  );
};
