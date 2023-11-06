import {
  CreateReturnSearch,
  HeadDivisionDropDown,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
  ReturnDraftList,
} from '@zonofi/commerce-masters-stack';
import {
  BatchSearchRequest,
  CreateReturnData,
  FetchReturnOrderDetailsResponse,
  ReturnOrderLine,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKeyList,
  getSelectedCfa,
  getSelectedCustomerDetails,
  updateSearchKeyList,
  useAppSelector,
  useBatchSearchMutation,
  useGetProductsListMutation,
  ListInputItemOptions,
  getSelectedHeadDivision,
  showToast,
  getSelectedCategory,
} from '@zonofi/seller-rtk-store';
import {
  LinearGradientCard,
  Tag,
  ThemeContext,
  colors,
  LoadingSpinner,
  Strings,
  AllReturnTypes,
  ReturnOrderLineStatusEnum,
  ErrorVariants,
  Modal,
  Button,
  InputField,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  UseTableConfigSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import _, { sum } from 'lodash';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import MuiModal from '@mui/material/Modal';
import { DateValidationError } from '@mui/x-date-pickers/models';
import moment from 'moment';
import Icon from 'react-native-easy-icon';

interface ManualReturnScreenProps {
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  returnLines: CreateReturnData[];
  setReturnLines: (val: CreateReturnData[]) => void;
  returnDetails?: Partial<FetchReturnOrderDetailsResponse>;
  updateDetails?: (val: Partial<FetchReturnOrderDetailsResponse>) => void;
  updateLines?: (val: ReturnOrderLine[]) => void;
  goBack: () => void;
  getReturnDetails: () => void;
  lrError?: boolean;
  setLRError?: (value: boolean) => void;
}

export const ManualReturnScreen: React.FC<ManualReturnScreenProps> = ({
  isEdit,
  setIsEdit,
  returnLines,
  setReturnLines,
  returnDetails,
  updateDetails,
  updateLines,
  goBack,
  getReturnDetails,
  lrError,
  setLRError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const createColumnConfig = UseTableConfigSelector('ManualReturn');
  const submitColumnConfig = UseTableConfigSelector('DraftReturn');

  const isCFA = useGetLoggedInUserType() === 'cfa';
  const searchKeyList = useAppSelector(getSearchKeyList);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [search] = useBatchSearchMutation();
  const [fetchProducts] = useGetProductsListMutation();
  const selectedCfa = useAppSelector(getSelectedCfa);
  const selectedHeadDivison = useAppSelector(getSelectedHeadDivision);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedReturnCategory = useAppSelector(getSelectedCategory);
  const [showSearchCard, setShowSearchCard] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [remainingSearchKeys, setRemainingSearchKeys] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('batch');
  const [searchedData, setSearchedData] = useState<CreateReturnData[]>([]);
  const [showLRModal, setShowLRModal] = useState(false);
  const [LRDetails, setLRDetails] = useState({
    lrNumber: returnDetails?.lrNumber,
    lrDate: returnDetails?.lrDate,
    noOfBoxes: returnDetails?.noOfBoxes,
    vehicleDetails: returnDetails?.vehicleDetails,
    goodsReceivedDate: returnDetails?.goodsReceivedDate,
  });
  const [openHeadDivisionModal, setOpenHeadDivisionModal] = useState(false);

  const customerId = useMemo(
    () =>
      returnDetails?.customerId ||
      selectedCustomer?.id ||
      selectedPrincipal?.inviteId,
    [returnDetails, selectedCustomer, selectedPrincipal?.inviteId]
  );

  const payload: BatchSearchRequest = {
    sellerWorkspace: selectedPrincipal?.sellerId,
    batchCodes: [],
    productVariantIds: [],
    includeProduct: true,
    includeInvoice: true,
    customerId: customerId,
    doPartialSearch: false,
    headDivisionId: returnDetails?.headDivisionId || selectedHeadDivison?.id,
    category: selectedReturnCategory.id,
  };

  const loggedInUserType = useGetLoggedInUserType();

  const batchSearch = async (pvIds: number[]) => {
    setSearchLoading(true);
    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    const allValues = new Set();

    let temp: CreateReturnData[] = returnLines;
    if (pvIds.length) {
      const response = await search({
        ...payload,
        productVariantIds: Array.from(new Set(pvIds)),
      }).unwrap();
      if (!_.isEmpty(response?.errorMsg)) {
        dispatch(
          showToast({
            canDisplay: true,
            message: response?.errorMsg?.join(),
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      }
      temp = response?.response.reduce<CreateReturnData[]>((acc, item) => {
        const {
          productVariantId,
          batchCode,
          invoiceLines,
          returnType,
          status,
        } = item;

        const tempAcc = acc.map((x) => {
          if (x.productVariant.id === productVariantId) {
            if (x.deleted) {
              x.deleted = false;
            }
            const existingBatches = new Set(x.batches?.map((x) => x.id));
            if (!existingBatches.has(item.id)) {
              if (!x.batches) {
                x.batches = [];
              }
              x.batches?.push(item);
            }
            if (
              batchCode === x.selectedBatch.batchCode ||
              searchKeys?.includes(batchCode.toLowerCase())
            ) {
              x.selectedBatch = item;
              if (
                !x.selectedInvoice &&
                invoiceLines &&
                !_.isEmpty(invoiceLines)
              )
                x.selectedInvoice = invoiceLines[0];
              if (!x.returnType) {
                if (returnType) {
                  x.returnType = returnType;
                } else {
                  x.returnType = AllReturnTypes.NotSold;
                }
              }
              if (!x.status) {
                if (status) {
                  x.status = status;
                } else {
                  x.status = ReturnOrderLineStatusEnum.Rejected;
                }
              }
            }
          }
          return x;
        });

        return tempAcc;
      }, returnLines);

      setReturnLines(temp);

      if (selectedCategory === 'batch') {
        temp.forEach((item) => {
          item.batches?.forEach((batch) => {
            const batchCode = batch?.batchCode?.toLowerCase();
            if (batchCode) {
              allValues.add(batchCode);
            }
          });
        });
      } else if (selectedCategory === 'product') {
        temp.forEach((item) => {
          const sku = item?.productVariant?.sku?.toLowerCase();
          if (sku) {
            allValues.add(sku);
          }
        });
      }
    }
    const remainingKeys = searchKeys?.filter((x) => !allValues.has(x));

    setShowSearchCard(!_.isEmpty(remainingKeys));
    setRemainingSearchKeys(remainingKeys || []);

    dispatch(updateSearchKeyList([]));
    setSearchLoading(false);
  };

  const createReturnLine = async (newPvIds: number[]) => {
    setSearchLoading(true);

    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    const allValues = new Set();

    newPvIds = newPvIds?.filter((pvId) => pvId !== null);

    if (newPvIds.length) {
      const response = await search({
        ...payload,
        productVariantIds: newPvIds,
      }).unwrap();

      if (!_.isEmpty(response?.errorMsg)) {
        setShowSearchCard(!_.isEmpty(searchKeys));
        setRemainingSearchKeys(searchKeys || []);
        dispatch(updateSearchKeyList([]));
        dispatch(
          showToast({
            canDisplay: true,
            message: response?.errorMsg?.join(),
            responseStatus: 'WARNING',
            type: ErrorVariants.WARNING,
          })
        );
      }

      const newLines: CreateReturnData[] = [];
      let count = 0;

      response?.response.forEach((item) => {
        const {
          productVariantId,
          batchCode,
          invoiceLines,
          category,
          returnType,
          status,
        } = item;

        if (
          newLines.some((line) => line.productVariant.id === productVariantId)
        ) {
          const line = newLines?.find(
            (line) => line.productVariant.id === productVariantId
          );

          line.batches.push(item);

          if (searchKeys?.includes(batchCode.toLowerCase())) {
            line.selectedBatch = item;
            if (
              !line.selectedInvoice &&
              invoiceLines &&
              !_.isEmpty(invoiceLines)
            )
              line.selectedInvoice = invoiceLines[0];
            if (!line.returnType) {
              if (returnType) {
                line.returnType = returnType;
              } else {
                line.returnType = AllReturnTypes.NotSold;
              }
            }
            if (!line.status) {
              if (status) {
                line.status = status;
              } else {
                line.status =
                  category === 'expired'
                    ? ReturnOrderLineStatusEnum.Accepted
                    : ReturnOrderLineStatusEnum.Rejected;
              }
            }
          }
        } else {
          const newReturnLine: CreateReturnData = {
            id: returnLines.length + count++,
            batches: [],
            selectedBatch: item,
            productVariant: {
              id: productVariantId,
              sku: item.productVariant.sku,
              name: item.productVariant.skuName,
            },
            quantity: 0,
            deleted: false,
            selectedInvoice:
              invoiceLines && !_.isEmpty(invoiceLines)
                ? invoiceLines[0]
                : undefined,
            edited: true,
          };

          if (searchKeys?.includes(batchCode.toLowerCase())) {
            newReturnLine.batches.push(item);
            if (!newReturnLine.returnType) {
              if (returnType) {
                newReturnLine.returnType = returnType;
              } else {
                newReturnLine.returnType = AllReturnTypes.NotSold;
              }
            }
            if (!newReturnLine.status) {
              if (status) {
                newReturnLine.status = status;
              } else {
                newReturnLine.status =
                  category === 'expired'
                    ? ReturnOrderLineStatusEnum.Accepted
                    : ReturnOrderLineStatusEnum.Rejected;
              }
            }
          }
          newLines.push(newReturnLine);
        }
      });
      setReturnLines([...newLines, ...returnLines]);

      if (selectedCategory === 'batch') {
        newLines.forEach((item) => {
          item.batches?.forEach((batch) => {
            const batchCode = batch?.batchCode?.toLowerCase();
            if (batchCode) {
              allValues.add(batchCode);
            }
          });
        });
      } else if (selectedCategory === 'product') {
        newLines.forEach((item) => {
          allValues.add(item.productVariant?.sku);
        });
      }

      const remainingKeys = searchKeys?.filter((x) => !allValues.has(x));

      setShowSearchCard(!_.isEmpty(remainingKeys));
      setRemainingSearchKeys(remainingKeys || []);

      dispatch(updateSearchKeyList([]));
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    if (isEdit) {
      if (selectedPrincipal?.isCfa) {
        const temp = returnLines.map((x) => {
          return {
            ...x,
            returnType: x.returnType || AllReturnTypes.NotSold,
            status: (
              Object.values(ReturnOrderLineStatusEnum) as string[]
            ).includes(x.status)
              ? x.status
              : ReturnOrderLineStatusEnum.Rejected,
          };
        });
        setReturnLines(temp);
      }
      const pvIds = returnLines.map(({ productVariant }) => productVariant.id);
      batchSearch(pvIds);
    }
  }, [isEdit]);

  const handleSearchEnter = async () => {
    const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());
    if (isEdit && !_.isEmpty(searchKeyList)) {
      let pvIds: number[] = [];

      if (selectedCategory === 'batch') {
        const response = await search({
          ...payload,
          batchCodes: searchKeyList,
        }).unwrap();
        if (!_.isEmpty(response?.errorMsg)) {
          setShowSearchCard(!_.isEmpty(searchKeys));
          setRemainingSearchKeys(searchKeys || []);
          dispatch(updateSearchKeyList([]));
          dispatch(
            showToast({
              canDisplay: true,
              message: response?.errorMsg?.join(),
              responseStatus: 'WARNING',
              type: ErrorVariants.WARNING,
            })
          );
          return;
        }
        pvIds = response?.response?.map(
          ({ productVariantId }) => productVariantId
        );
      } else if (selectedCategory === 'product') {
        const invalidSkus: string[] = [];
        const productPromises = searchKeyList.map(async (searchKey) => {
          const product = await fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: { customerId: customerId },
            body: { skuCode: searchKey },
          }).unwrap();
          if (product.products.length !== 0) {
            return product.products[0].productVariants[0].id;
          } else {
            invalidSkus.push(searchKey);
          }
        });
        pvIds = await Promise.all(productPromises);
      }

      createReturnLine(pvIds);
    } else {
      let temp: CreateReturnData[] = [];
      const searchKeys = searchKeyList?.map((x) => x?.toLowerCase());

      if (selectedCategory === 'batch') {
        temp = returnLines.filter(({ selectedBatch }) =>
          searchKeys.includes(selectedBatch.batchCode.toLowerCase())
        );
      } else if (selectedCategory === 'product') {
        temp = returnLines.filter(({ productVariant }) =>
          searchKeys.includes(productVariant.sku)
        );
      }

      setSearchedData(temp);
    }
  };

  const renderSearchCard = () => {
    return (
      <View
        style={[
          {
            backgroundColor: theme.table.linearGradient.primary,
          },
          styles.searchCard,
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              ...theme.fontConfig.regular,
              fontSize: 12,
              color: theme.status.danger,
            }}
          >
            {`These ${
              selectedCategory === 'batch' ? 'batches' : 'products'
            } are not found:`}
          </Text>
          {remainingSearchKeys?.map((item: string) => (
            <Tag style={theme.searchKeyTags} label={item} />
          ))}
        </View>
        <Text
          style={{
            ...theme.fontConfig.bold,
            fontSize: 12,
            color: theme.status.success,
          }}
          onPress={() => setShowSearchCard(false)}
        >
          Clear Results
        </Text>
      </View>
    );
  };

  const saveLRDetails = () => {
    updateDetails({
      lrNumber: LRDetails.lrNumber,
      lrDate: LRDetails?.lrDate
        ? dayjs(LRDetails?.lrDate).format('YYYY-MM-DD')
        : '',
      noOfBoxes: Number(LRDetails.noOfBoxes),
      vehicleDetails: LRDetails.vehicleDetails,
      goodsReceivedDate: LRDetails?.goodsReceivedDate
        ? dayjs(LRDetails?.goodsReceivedDate).format('YYYY-MM-DD')
        : '',
    });
    setLRError(false);
    setShowLRModal(false);
  };

  const renderInput = (
    heading: string,
    value: string | number,
    type: string,
    date?: boolean,
    setError?: any,
    errorMessage?: any
  ) => {
    return (
      <View
        style={[
          {
            marginRight: 10,
          },
          type === 'noOfBoxes'
            ? {
                width: '48%',
              }
            : { flex: 1 },
        ]}
      >
        {date ? (
          <View style={{ paddingTop: 8 }}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                disableFuture
                label={heading}
                value={value ? dayjs(value) : null}
                maxDate={dayjs(new Date())}
                onError={(newError) => setError(newError)}
                slotProps={{
                  textField: {
                    helperText: errorMessage,
                  },
                }}
                onChange={(newValue) => {
                  setLRDetails((prevState) => {
                    return {
                      ...prevState,
                      [type]: newValue,
                    };
                  });
                }}
                format="DD/MM/YYYY"
                sx={{
                  width: '100%',
                  '& .MuiInputLabel-root.Mui-focused': { color: '#979797' }, //styles the label
                  '& .MuiOutlinedInput-root': {
                    '&:hover > fieldset': { borderColor: '#29346280' },
                    borderRadius: '10px',
                    borderWidth: '1px',
                    fontSize: 15,
                  },
                }}
              />
            </LocalizationProvider>
          </View>
        ) : (
          <InputField
            label={heading}
            initialValue={value?.toString()}
            borderRadius={10}
            textStyle={{
              fontSize: 15,
            }}
            name={type}
            onChangeText={(text, name) => {
              if (
                type === 'vehicleDetails' &&
                LRDetails.vehicleDetails?.length > 120
              ) {
                return;
              }
              setLRDetails((prevState) => {
                return {
                  ...prevState,
                  [name]: text,
                };
              });
            }}
            multiline={type === 'vehicleDetails'}
            numberOfLines={type === 'vehicleDetails' && 3}
          />
        )}
      </View>
    );
  };

  const LRDetailsCard = () => {
    const [lrDateError, setLRDateError] = useState<DateValidationError>();
    const [goodsReceivedDateError, setGoodsReceivedDateError] =
      useState<DateValidationError>();

    const setErrorMesssage = (error: DateValidationError) => {
      switch (error) {
        case 'disableFuture': {
          return `Please select a date before ${moment()
            .add(1, 'days')
            .format('DD/MM/YYYY')}`;
        }
        case 'invalidDate': {
          return 'Your date is not valid';
        }
        default: {
          return '';
        }
      }
    };

    const lrErrorerrorMessage = setErrorMesssage(lrDateError);
    const goodsReceivedDateErrorMessage = setErrorMesssage(
      goodsReceivedDateError
    );

    const disableButton =
      _.isEmpty(LRDetails.lrNumber) ||
      (LRDetails.noOfBoxes === 0 ? false : !LRDetails.noOfBoxes) ||
      _.isEmpty(LRDetails.lrDate) ||
      lrDateError ||
      (isCFA && _.isEmpty(LRDetails.goodsReceivedDate)) ||
      goodsReceivedDateError;

    return (
      <View
        style={{
          backgroundColor: colors.zonoWhite.color,
          borderRadius: 10,
          paddingTop: 10,
          paddingHorizontal: 40,
          paddingBottom: 40,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
          <Icon
            onPress={() => setShowLRModal(false)}
            type="antdesign"
            name="closecircleo"
            size={25}
            style={{ color: '#9295A5' }}
          />
        </View>
        <View style={styles.message}>
          <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
            Add LR & Vehicle Details
          </Text>
          {lrError ? (
            <Text
              style={[
                styles.messageDesc,
                { ...theme.fontConfig.regular, color: colors.persianRed.color },
              ]}
            >
              Please fill the mandatory fields
            </Text>
          ) : (
            <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
              Help us with lorry receipt and vehicle details.
            </Text>
          )}
        </View>
        <View style={styles.details}>
          <View style={styles.detailsRow1}>
            {renderInput('LR Number*', LRDetails?.lrNumber, 'lrNumber')}
            {renderInput(
              'LR Date*',
              LRDetails?.lrDate,
              'lrDate',
              true,
              setLRDateError,
              lrErrorerrorMessage
            )}
          </View>
          <View style={styles.detailsRow2}>
            {renderInput('No. of Boxes*', LRDetails?.noOfBoxes, 'noOfBoxes')}
            {isCFA &&
              renderInput(
                'Goods Received Date*',
                LRDetails?.goodsReceivedDate,
                'goodsReceivedDate',
                true,
                setGoodsReceivedDateError,
                goodsReceivedDateErrorMessage
              )}
          </View>
          <View style={styles.detailsRow3}>
            {renderInput(
              'Vehicle Details',
              LRDetails?.vehicleDetails,
              'vehicleDetails'
            )}
          </View>
        </View>

        <Button
          variant={disableButton ? 'plain' : 'gradient'}
          text={'Save'}
          onPress={saveLRDetails}
          disabled={Boolean(disableButton)}
          plainColor={theme.disabledButton.background}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            {
              ...theme.fontConfig.bold,
              color: disableButton
                ? theme.disabledButton.text
                : colors.white.color,
              textAlign: 'center',
            },
          ]}
          outerStyle={{}}
        />
      </View>
    );
  };

  useEffect(() => {
    if (lrError) {
      setShowLRModal(true);
    }
  }, [lrError]);

  const headDivisionCard = () => {
    return (
      <View>
        <View style={{ alignItems: 'center' }}>
          <Text
            style={{
              ...theme.fontConfig.bold,
              color: theme.text.primary,
              fontSize: 22,
              lineHeight: 25,
              textAlign: 'center',
            }}
          >
            {'Header Division Selection'}
          </Text>
          <Text
            style={{
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              fontSize: 16,
              lineHeight: 19,
              marginTop: 10,
              textAlign: 'center',
            }}
          >
            {'Please select Header Division to continue'}
          </Text>
        </View>
        <View style={{ marginVertical: 50 }}>
          <HeadDivisionDropDown />
        </View>
        <Button
          disabled={_.isEmpty(selectedHeadDivison.id)}
          variant={!_.isEmpty(selectedHeadDivison.id) ? 'gradient' : 'plain'}
          plainColor={theme.disabledButton.background}
          gradientColors={Object.values(theme.gradientFilter)}
          text={'Continue'}
          textStyle={{
            ...theme.fontConfig.bold,
            fontSize: 16,
            color: !_.isEmpty(selectedHeadDivison.id)
              ? colors.white.color
              : theme.disabledButton.text,
          }}
          outerStyle={{}}
          onPress={() => setOpenHeadDivisionModal(false)}
        />
      </View>
    );
  };

  useEffect(() => {
    if (isEdit && _.isNull(returnDetails?.headDivisionId)) {
      setOpenHeadDivisionModal(true);
    }
  }, [returnDetails]);

  return (
    <View style={styles.container}>
      <ReturnDetailsHeader
        skuCount={returnDetails?.skucount}
        id={returnDetails?.id}
        status={returnDetails?.status || 'DRAFT'}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        goBack={goBack}
        cfaId={returnDetails?.cfaId || selectedCfa?.id}
        headDivisionId={
          returnDetails?.headDivisionId || selectedHeadDivison?.id
        }
        category={returnDetails?.category || selectedReturnCategory?.id}
        importSource={returnDetails?.importSource || 'manual'}
        returnLines={returnLines}
        refNumber={returnDetails?.refOrderNumber}
        customerId={returnDetails?.customerId}
        updateDetails={updateDetails}
        updateLines={updateLines}
        userType={returnDetails?.userType}
        getReturnDetails={getReturnDetails}
        lrDate={returnDetails?.lrDate}
        lrNumber={returnDetails?.lrNumber}
        noOfBoxes={returnDetails?.noOfBoxes}
        vehicleDetails={returnDetails?.vehicleDetails}
        goodsReceivedDate={returnDetails?.goodsReceivedDate}
        setLRError={setLRError}
      />
      <ReturnDetailsSummary
        debitNote={returnDetails?.customerRefInvoiceNumber}
        isEdit={isEdit}
        status={returnDetails?.status || 'DRAFT'}
        createdByName={returnDetails?.createdByName || 'You'}
        createdAt={returnDetails?.createdAt ?? ''}
        documentDate={returnDetails?.documentDate}
        source={returnDetails?.importSource ?? 'manual'}
        returnAmt={sum(
          returnLines
            ?.filter((currLine) => !currLine?.deleted)
            ?.map(
              (x) =>
                (x?.selectedInvoice?.listPrice ||
                  Number(x?.selectedBatch?.listPrice)) * x.quantity
            )
        )}
        skuCount={
          returnDetails?.skucount ??
          new Set(
            returnLines
              ?.filter((x) => !x.deleted)
              ?.map((product) => product.selectedBatch.batchCode)
          ).size !== 0
            ? new Set(
                returnLines
                  ?.filter((x) => !x.deleted)
                  ?.map((product) => product.selectedBatch.batchCode)
              ).size.toString()
            : '-'
        }
        cfaName={returnDetails?.cfaName || selectedCfa?.name || '-'}
        customerName={
          returnDetails?.customerName || selectedCustomer?.name || '-'
        }
        headDivisionName={
          returnDetails?.headDivisionName || selectedHeadDivison?.name || '-'
        }
        setShowLRModal={setShowLRModal}
        lrDetails={{
          lrNumber: returnDetails?.lrNumber,
          lrDate: returnDetails?.lrDate,
          noOfBoxes: returnDetails?.noOfBoxes,
          vehicleDetails: returnDetails?.vehicleDetails,
        }}
      />
      <LinearGradientCard cardStyle={styles.cardContainer}>
        <View style={{ paddingHorizontal: 20 }}>
          <CustomHeader
            left={['search']}
            right={[]}
            search={{
              custom: (
                <CreateReturnSearch
                  handleSearch={handleSearchEnter}
                  renderSearchCard={renderSearchCard}
                  showSearchCard={showSearchCard}
                  selectedCategory={selectedCategory}
                  onSelectCategory={(options, id) => {
                    setSelectedCategory(
                      options
                        .find((x) => x.id === id)
                        ?.mainText?.toLocaleLowerCase() ?? ''
                    );
                    dispatch(updateSearchKeyList([]));
                    setShowSearchCard(false);
                  }}
                />
              ),
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.batchCategory,
                ListInputItemOptions.returnType,
                ListInputItemOptions.returnLineStatus,
              ],
            }}
          />
        </View>
        <View style={{ zIndex: -1, flex: 1 }}>
          <View style={styles.banner}>
            <Text style={[theme.fontConfig.regular, styles.bannerText]}>
              {Strings.DRAFT_RETURN_INFO}
            </Text>
          </View>
          {_.isEmpty(returnLines) && searchLoading ? (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <LoadingSpinner size={'large'} />
            </View>
          ) : (
            <ReturnDraftList
              columnConfig={isEdit ? createColumnConfig : submitColumnConfig}
              data={
                !isEdit && !_.isEmpty(searchKeyList)
                  ? searchedData
                  : returnLines
              }
              setData={setReturnLines}
              isEdit={isEdit}
              customerId={customerId}
              headDivisionId={
                returnDetails?.headDivisionId || selectedHeadDivison?.id
              }
              loggedInUserType={loggedInUserType}
              category={returnDetails?.category || selectedReturnCategory?.id}
            />
          )}
        </View>
      </LinearGradientCard>
      <Modal
        open={openHeadDivisionModal}
        onClickClose={() => {
          setIsEdit(false);
        }}
        modalContent={headDivisionCard()}
        customModalStyle={{
          paddingHorizontal: '4rem',
          paddingVertical: '3rem',
          minWidth: '30%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
      <MuiModal
        sx={{
          width: 548,
          height: 495,
          top: '20%',
          left: '35%',
        }}
        open={showLRModal}
        onClose={() => {
          setLRError(false);
          setShowLRModal(false);
        }}
      >
        {LRDetailsCard()}
      </MuiModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 10, flex: 1, paddingBottom: 10 },
  cardContainer: {
    paddingVertical: 10,
    flex: 1,
    borderRadius: 4,
  },
  banner: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.antiqueWhite.opacity40,
    height: 24,
  },
  bannerText: {
    fontSize: 12,
    color: colors.milkChocolate.color,
    textAlign: 'center',
  },
  searchCard: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  message: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 22,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 15,
  },
  details: {
    marginVertical: '2rem',
    alignItems: 'flex-start',
  },
  detailsRow1: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  detailsRow2: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
  },
  detailsRow3: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 40,
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  buttonText: {
    fontSize: 16,
  },
});
