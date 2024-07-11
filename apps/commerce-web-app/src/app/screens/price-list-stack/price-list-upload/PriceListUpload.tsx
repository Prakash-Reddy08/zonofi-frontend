import React, { useContext, useEffect, useState } from 'react';
import {
  PriceListForm,
  PriceListUploadHeader,
  BottomView,
  PriceProductList,
  PriceListDetails,
} from '@zonofi/commerce-price-list-stack';
import '../price-list.scss';
import {
  CriteriaEnum,
  dispatch,
  getCfaCustomerIds,
  getModifiedList,
  getPriceListFormData,
  getWorkspaceId,
  updateMultipleColumnsState,
  useAppSelector,
  useCreatePriceListMutation,
} from '@zonofi/seller-rtk-store';
import { ConfirmationModal, SuccessModal } from '@zonofi/commerce-common';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';

export const PriceListUpload: React.FC = () => {
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [totalProduct, setTotalProduct] = useState(0);
  const [codeErr, setCodeErr] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [createPriceListReq, createPriceListres] = useCreatePriceListMutation();
  const formDetails = useAppSelector(getPriceListFormData);
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const modifiedData = useAppSelector(getModifiedList);
  const cfaAndCustomerIds = useAppSelector(getCfaCustomerIds);
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;

  const getCriteria = () => {
    if (
      cfaAndCustomerIds.pincode.length !== 0 &&
      cfaAndCustomerIds.cfaIds.length !== 0 &&
      cfaAndCustomerIds.customerIds.length !== 0
    ) {
      return CriteriaEnum.PINCODE_CFA_CUSTOMER;
    } else if (
      cfaAndCustomerIds.pincode.length !== 0 &&
      cfaAndCustomerIds.cfaIds.length !== 0
    ) {
      return CriteriaEnum.PINCODE_CFA;
    } else if (
      cfaAndCustomerIds.cfaIds.length !== 0 &&
      cfaAndCustomerIds.customerIds.length !== 0
    ) {
      return CriteriaEnum.CFA_CUSTOMER;
    } else if (
      cfaAndCustomerIds.pincode.length !== 0 &&
      cfaAndCustomerIds.customerName.length !== 0
    ) {
      return CriteriaEnum.PINCODE_CUSTOMER;
    } else if (cfaAndCustomerIds.customerIds.length !== 0) {
      return CriteriaEnum.CUSTOMER;
    } else if (cfaAndCustomerIds.pincode.length !== 0) {
      return CriteriaEnum.PINCODE;
    }

    return CriteriaEnum.CFA;
  };

  const createPriceList = () => {
    createPriceListReq({
      createPriceListBody: {
        name: formDetails.name,
        code: formDetails.code,
        type: formDetails.type,
        startDate: formDetails.startDate,
        endDate: formDetails.endDate,
        criteria: getCriteria(),
        sellerWorkspaceId: selectedPrincipal,
        priceListItems: modifiedData.map((item) => ({
          productVariantId: Number(item.id),
          pts: Number(item.ptr),
          ptr: Number(item.price),
        })),
        priceConditions: {
          cfaIds: cfaAndCustomerIds.cfaIds,
          customerIds: cfaAndCustomerIds.customerIds,
          pinCodes: cfaAndCustomerIds.pincode,
        },
      },
    });
  };

  useEffect(() => {
    if (createPriceListres.isSuccess) {
      setOpenSuccessModal(true);
    } else if (createPriceListres.isError) {
      setOpenWarningModal(true);
    }
  }, [createPriceListres]);

  useEffect(() => {
    if (page === 2) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: true },
            { toggleColumn: 'marginPrice', isVisible: true },
            { toggleColumn: 'newBuyingPrice', isVisible: false },
            { toggleColumn: 'newSellingPrice', isVisible: false },
          ],
        })
      );
    }

    if (page === 3) {
      setOpenConfirmationModal(false);
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: false },
            { toggleColumn: 'marginPrice', isVisible: false },
            { toggleColumn: 'newBuyingPrice', isVisible: true },
            { toggleColumn: 'newSellingPrice', isVisible: true },
          ],
        })
      );
    }
  }, [page]);

  const ConfirmModal = () => {
    return (
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={() => setPage((prev) => prev + 1)}
        confirmMessage={
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '16px',
              color: '#414854',
            }}
          >
            We’ve mapped {totalProduct} products, with price modifications for{' '}
            {modifiedData.length} of them . Are you sure you want to proceed to
            review these records?
          </span>
        }
      />
    );
  };

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  const isUpdated = getUpdatePriceListValue() ? 'Updated' : 'Created';

  const successModal = () => {
    return (
      <SuccessModal
        open={openSuccessModal}
        onClose={() => {
          setOpenSuccessModal(false);
          navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
        }}
        successMessage={
          <>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '20px',
                color: '#414854',
                marginBottom: '18px',
              }}
            >
              Price List {isUpdated}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '16px',
                color: '#414854',
              }}
            >
              {`Price list with name “${formDetails.name}” and code
              “${formDetails.code}” has been ${isUpdated} successfully.`}
            </span>
          </>
        }
        buttonText={'Done'}
        onButtonPress={() => {
          setOpenSuccessModal(false);
          navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
        }}
      />
    );
  };

  const closeWarningModal = () => {
    setOpenWarningModal(false);
    navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
  };
  const warningModal = () => {
    return (
      <WarningModal
        open={openWarningModal}
        onClose={() => closeWarningModal()}
        cancelButton={{ text: 'Try Again', onPress: () => closeWarningModal() }}
      />
    );
  };

  const priceListId = useLocation().state?.id;

  // Switch condition for the which page is to be shown
  const getPage = () => {
    switch (page) {
      case 1:
        return <PriceListForm isCodeExist={(val) => setCodeErr(val)} />;
      case 2:
        return (
          <PriceProductList
            priceListId={priceListId}
            page={page}
            setAllProductNumber={(val) => setTotalProduct(val)}
          />
        );
      case 3:
        return (
          <div className="price-list-upload-page-3">
            <PriceListDetails />
            <PriceProductList page={page} />
          </div>
        );
      default:
        return;
    }
  };

  const onClickContinue = () => {
    if (page === 2) {
      setOpenConfirmationModal(true);
      return;
    }
    if (page === 3) {
      createPriceList();
    }
    if (page < 3) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div className="price-list-upload">
      <PriceListUploadHeader
        page={page}
        onClickBack={() => setPage((prev) => prev - 1)}
      />
      {getPage()}
      <BottomView
        page={page}
        onContinue={() => onClickContinue()}
        bottomData={totalProduct}
        codeErr={codeErr}
      />
      {ConfirmModal()}
      {successModal()}
      {warningModal()}
    </div>
  );
};
