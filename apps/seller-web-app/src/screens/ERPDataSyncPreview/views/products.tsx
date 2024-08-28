import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncProductConfig } from '../configs/products';
import {
  BulkImportDataRecord,
  ERPMappingSuggested,
  ErrorVariants,
  ProductVariants,
  dispatch,
  showToast,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { CustomHeader, Z_SVGS } from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import './views.scss';
import { ProductListDrawer } from '@zonofi/commerce-products-stack';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import {
  DropDown,
  MappingStatusTag,
  TextPair,
  confirmModalDataProduct,
} from '../common';

interface ProductsProps {
  onContinue: () => any;
  uploadBatchId: string;
}

export const Products: React.FC<ProductsProps> = ({
  onContinue,
  uploadBatchId,
}) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});
  const [openProductListDrawer, setOpenProductListDrawer] = useState<{
    open: boolean;
    editingRecord: BulkImportDataRecord;
  }>({
    open: false,
    editingRecord: null,
  });
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [isSkip, setIsSkip] = useState(false);
  const [getProductsPreviewAPI, getProductsPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const columns = useReactTableCell(
    ERPDataSyncProductConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const onConfirm = () => {
    updateRecordAPI({
      uploadBatchId,
      body: Object.keys(editedRecords)?.map((key) => {
        const value = editedRecords[key];
        const mapping_status =
          value?.mapping_status === 'NEW'
            ? 'MANUALLY_MAPPED'
            : value?.mapping_status;
        return {
          id: value?.id,
          parentSku: value?.parentSku,
          mapping_status: mapping_status,
          mapping_criteria: value?.mapping_criteria,
          mapping_selected: value?.mapping_selected,
          toBeProcessed: value?.toBeProcessed,
        };
      }),
      params: {
        isConfirmed: true,
      },
    });
  };

  const onSkip = () => {
    if (erpBatchStatus === 'COMPLETED') {
      onContinue();
    } else {
      setIsSkip(true);
      updateRecordAPI({
        uploadBatchId,
        body: [],
        params: {
          isConfirmed: false,
        },
      });
    }
  };

  const verifyAndUpdate = (editedRecord: BulkImportDataRecord) => {
    const originalRecord = getProductsPreviewAPIResponse?.data?.records?.filter(
      (i) => i?.id === editedRecord?.id
    )?.[0];
    const isEdited =
      originalRecord?.toBeProcessed !== editedRecord?.toBeProcessed ||
      originalRecord?.mapping_selected !== editedRecord?.mapping_selected ||
      originalRecord?.mapping_status !== editedRecord?.mapping_status;

    if (isEdited) {
      setEditedRecords((prevState) => ({
        ...prevState,
        [editedRecord?.id]: editedRecord,
      }));
    } else {
      setEditedRecords((prevState) => {
        const newState = { ...prevState };
        delete newState[editedRecord?.id];
        return newState;
      });
    }
  };

  const getProductDetails = (
    item: BulkImportDataRecord,
    isMapped: boolean,
    mappedTo: ERPMappingSuggested
  ) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {item?.name}
        </span>
        <DropDown
          master="Products"
          disabled={
            erpBatchStatus === 'COMPLETED' ||
            item?.mapping_status === 'EXISTING'
          }
          selectedValue={
            isMapped
              ? mappedTo?.name
              : item?.mapping_status === 'NEW'
              ? 'Create as New Product'
              : 'Add as new or select existing product'
          }
          selectedValueStyle={
            (erpBatchStatus === 'COMPLETED' && {
              color: '#5d5d5d',
            }) ||
            (!isMapped &&
              item?.mapping_status !== 'NEW' && {
                color: '#758195',
              })
          }
          onSelectOption={(option) => {
            onSelectRecommendedProduct(option?.id, item);
          }}
          hideAvatar={true}
          showCreateNew={true}
          showViewAll={true}
          onClickCreateNew={() => {
            onSelectCreateNew(item);
          }}
          onClickViewAll={() => {
            setOpenProductListDrawer({
              open: true,
              editingRecord: item,
            });
          }}
          options={
            (item?.mapping_suggested &&
              item?.mapping_suggested
                ?.filter(
                  (i) => i?.productId?.toString() !== item?.mapping_selected
                )
                ?.map((option) => ({
                  id: option?.productId?.toString(),
                  text1: option?.name,
                  text2: `sku: ${option?.sku}`,
                }))) ||
            []
          }
          optionsCustomClass="drop-down-option-item-column"
        />
      </div>
    );
  };

  const renderCheckbox = (item: BulkImportDataRecord, disabled: boolean) => {
    let onCheck = undefined;
    let opacity = 0.5;
    if (erpBatchStatus !== 'COMPLETED' && item?.mapping_status !== 'EXISTING') {
      onCheck = () => toggleSelection(item);
      opacity = 1;
    }
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={onCheck}
        style={{
          padding: '0px 32px',
          opacity: opacity,
        }}
      />
    );
  };

  const getPrice = (text1: number, text2?: number) => {
    return (
      <TextPair
        firstText={getFormattedAmount(text1)}
        secondText={(text2 && getFormattedAmount(text2)) || ''}
      />
    );
  };

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      switch (key) {
        case 'SKU':
          return 'Sku';
        case 'PRODUCT_NAME':
          return 'Product Name';
        case 'DOC_NUMBER':
          return 'Doc Number';
        default:
          return '';
      }
    };

    if (!key) {
      return <></>;
    }

    if (key === 'NEW') {
      return (
        <span
          style={{
            color: '#414854',
            fontSize: 12,
            ...theme.fontConfig.italic,
          }}
        >
          We will add as new product
        </span>
      );
    }

    return (
      <span
        style={{
          color: '#414854',
          fontSize: 12,
          ...theme.fontConfig.italic,
        }}
      >
        Mapping based on{' '}
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    verifyAndUpdate(temp);
  };

  const onSelectCreateNew = (recordToUpdate: BulkImportDataRecord) => {
    let temp = recordToUpdate;
    temp = {
      ...temp,
      mapping_selected: null,
      mapping_criteria: {
        criteria: 'NEW',
      },
      mapping_status: 'NEW',
    };
    verifyAndUpdate(temp);
  };

  const onSelectRecommendedProduct = (
    selectedProductId: string,
    recordToUpdateTo: BulkImportDataRecord
  ) => {
    let temp = recordToUpdateTo;
    temp = {
      ...temp,
      mapping_selected: selectedProductId,
      mapping_criteria: {
        criteria: null,
      },
      mapping_status: null,
    };
    verifyAndUpdate(temp);
  };

  const onSelectProduct = (product: ProductVariants) => {
    let temp = { ...openProductListDrawer?.editingRecord };

    const newSuggestedProduct = {
      productId: product?.id,
      name: product?.name,
      sku: product?.sku,
      buyingPrice: product?.price,
      sellingPrice: product?.PTR,
    };
    temp = {
      ...temp,
      mapping_status: 'MAPPING_FOUND',
      mapping_criteria: {
        criteria: null,
      },
      mapping_selected: product?.id?.toString(),
      mapping_suggested: [
        ...(temp?.mapping_suggested || []),
        { ...newSuggestedProduct },
      ],
    };

    verifyAndUpdate(temp);

    setOpenProductListDrawer({
      open: false,
      editingRecord: null,
    });
  };

  const getColumnData = useCallback(() => {
    return getProductsPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isMapped = false;
      let mappedTo: ERPMappingSuggested = null;
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      if (item?.mapping_selected && item?.mapping_selected?.length !== 0) {
        isMapped = true;
        mappedTo = item?.mapping_suggested?.filter(
          (i) => i?.productId?.toString() === item?.mapping_selected
        )?.[0];
      }

      return {
        sNo: getProductsPreviewAPIResponse?.data?.startRecord + index,
        updateData: renderCheckbox(item, false),
        productName: getProductDetails(item, isMapped, mappedTo),
        sku: (
          <TextPair
            firstText={item?.parentSku}
            secondText={isMapped ? mappedTo?.sku : 'N/A'}
          />
        ),
        sellingPrice: getPrice(
          item?.productVariants_listPrice / 100,
          isMapped ? mappedTo?.buyingPrice / 100 || 0 : 0
        ),
        margin: getPrice(0, 0),
        packSize: (
          <TextPair
            firstText={item?.productVariants_packSize?.toString() || '-'}
            secondText={mappedTo?.packSize?.toString() || ''}
          />
        ),
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity="PRODUCT"
            subText={getMappingBasedOnText(item?.mapping_criteria?.criteria)}
          />
        ),
      };
    });
  }, [getProductsPreviewAPIResponse, editedRecords]);

  const calculateWarningInfo = () => {
    const counts = getProductsPreviewAPIResponse?.data?.mappingStatusAndCounts;
    let updateRecordCount = counts?.MAPPING_FOUND;
    let foundCount = counts?.EXISTING;
    let newCreatedCount = counts?.MAPPING_NOT_FOUND + counts?.null;
    let partialCount = counts?.MAPPED_PARTIALLY;

    if (Object.keys(editedRecords)?.length !== 0) {
      Object.keys(editedRecords)?.map((key) => {
        const item = editedRecords[key];
        if (item?.toBeProcessed) {
          if (item?.original_mapping_status === 'MAPPING_FOUND') {
            updateRecordCount -= 1;
          } else if (
            item?.original_mapping_status === 'MAPPING_NOT_FOUND' ||
            item?.original_mapping_status === 'NEW'
          ) {
            newCreatedCount -= 1;
          } else if (item?.original_mapping_status === 'MAPPED_PARTIALLY') {
            partialCount -= 1;
          }

          if (item?.mapping_status === 'MAPPING_FOUND') {
            updateRecordCount += 1;
          } else if (
            item?.mapping_status === 'MAPPING_NOT_FOUND' ||
            item?.mapping_status === 'NEW'
          ) {
            newCreatedCount += 1;
          } else if (item?.mapping_status === 'MAPPED_PARTIALLY') {
            partialCount += 1;
          }
        }
      });
    }
    //   let isEdited = editedRecords?.[item?.id];

    //   if (isEdited) {
    //     item = editedRecords[item?.id];
    //   }
    //   if (item?.toBeProcessed) {
    //     if (item?.mapping_status === 'EXISTING') {
    //       foundCount += 1;
    //     } else if (item?.mapping_status === 'MAPPING_FOUND') {
    //       updateRecordCount += 1;
    //     } else if (
    //       item?.mapping_status === 'MAPPING_NOT_FOUND' ||
    //       item?.mapping_status === 'NEW'
    //     ) {
    //       newCreatedCount += 1;
    //     } else if (item?.mapping_status === 'MAPPED_PARTIALLY') {
    //       partialCount += 1;
    //     }
    //   }
    // });
    return { foundCount, newCreatedCount, updateRecordCount, partialCount };
  };

  const ConfirmModalContent = () => {
    const { foundCount, newCreatedCount, updateRecordCount, partialCount } =
      calculateWarningInfo();
    const counts = {
      found: foundCount,
      new: newCreatedCount,
      update: updateRecordCount,
      notFound: 0,
      partial: partialCount,
    };
    return (
      <div className="erp-confirmation-modal-sections">
        {confirmModalDataProduct.map((item) => {
          const count = counts[item?.key];
          if (count !== 0) {
            return (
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
                  firstText={item?.text1?.replace('X', count)}
                  textStyle1={{ fontWeight: 600, color: '#414854' }}
                  secondText={item?.text2}
                  textStyle2={{ color: '#758195' }}
                />
              </div>
            );
          }
          return <></>;
        })}
      </div>
    );
  };

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  const mappedValue = useMemo(() => {
    return getProductsPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getProductsPreviewAPIResponse, editedRecords]);

  const disableConfirmBtn = useMemo(() => {
    // let processedAnyRecord = true;
    // for (let item of getProductsPreviewAPIResponse?.data?.records || []) {
    //   if (editedRecords[item?.id]) {
    //     item = editedRecords[item?.id];
    //   }
    //   if (item?.toBeProcessed) {
    //     processedAnyRecord = false;
    //     break;
    //   }
    // }
    // return processedAnyRecord;
    return false;
  }, [editedRecords, getProductsPreviewAPIResponse]);

  useEffect(() => {
    if (uploadBatchId) {
      getProductsPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'PRODUCT_MASTER',
          pageNo: pageNo,
          pageSize: pageSize,
        },
      });
    }
  }, [uploadBatchId, pageNo, pageSize]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      setOpenConfirmationModal(false);
      setIsSkip(false);
      onContinue();
    } else if (updateRecordAPIResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong!',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateRecordAPIResponse]);

  console.log('editedRecords: ', editedRecords);

  return (
    <>
      <div className="erp-sync-preview-custom-header" style={{ zIndex: 0 }}>
        <CustomHeader
          customHeight={50}
          left={['heading']}
          right={['pagination']}
          pagination={{
            startRecord: getProductsPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getProductsPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords:
              getProductsPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getProductsPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          heading={{ text: 'Products' }}
          subHeading={{
            text: 'Please map these below products with the Zotok products for synchronization and better experience.',
            textColor: '#44546F',
          }}
        />
      </div>
      <div className="invoice-table">
        {getProductsPreviewAPIResponse?.isFetching ||
        getProductsPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getProductsPreviewAPIResponse?.isSuccess ? (
          getProductsPreviewAPIResponse?.data?.records?.length !== 0 ? (
            <>
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
                showFixedColumnShadow={true}
              />
              <Footer
                progressBar={{
                  totalValue:
                    getProductsPreviewAPIResponse?.data?.records?.length,
                  mappedValue: mappedValue,
                }}
                firstButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? 'Next'
                    : isSkip
                    ? 'Please wait...'
                    : 'Skip'
                }
                onClickFirstButton={() => onSkip()}
                secondButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? undefined
                    : 'Confirm & Continue'
                }
                onClickSecondButton={() => setOpenConfirmationModal(true)}
                isBtnsDisabled={isSkip}
                secondButtonDisabled={disableConfirmBtn}
              />
            </>
          ) : (
            <>
              <div className="erp-error-screen">
                <span style={theme.fontConfig.regular}>No records found</span>
              </div>
              <Footer
                firstButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? 'Next'
                    : isSkip
                    ? 'Please wait...'
                    : 'Skip'
                }
                onClickFirstButton={() => onSkip()}
                isBtnsDisabled={isSkip}
                secondButtonDisabled={disableConfirmBtn}
              />
            </>
          )
        ) : getProductsPreviewAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : null}
      </div>

      <ProductListDrawer
        open={openProductListDrawer?.open}
        onClose={() =>
          setOpenProductListDrawer({
            open: false,
            editingRecord: null,
          })
        }
        headingText="View All Products"
        onSelect={(selectedProduct) => onSelectProduct(selectedProduct)}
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
              Product sync confirmation!
            </span>
            <ConfirmModalContent />
            <div
              className="erp-confirmation-modal-btns"
              style={theme.fontConfig.semiBold}
            >
              <div
                className="erp-footer-btn-secondary"
                onClick={() =>
                  isModalBtnDisable ? {} : setOpenConfirmationModal(false)
                }
                aria-disabled={isModalBtnDisable}
              >
                Cancel
              </div>
              <div
                className="erp-footer-btn-primary"
                onClick={isModalBtnDisable ? null : onConfirm}
              >
                {updateRecordAPIResponse?.isLoading
                  ? 'Please Wait...'
                  : `Confirm`}
              </div>
            </div>
          </div>
        }
      />
    </>
  );
};

export default Products;
