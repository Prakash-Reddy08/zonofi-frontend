import {
  Button,
  CustomBeacon,
  CustomPopUp,
  EmptyViewNew,
  Environment,
  LinearGradientCard,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
  fontConfig,
  globalStyles,
  highlight,
} from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import { ToastType } from '@zonofi/commerce-design-system';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import {
  dispatch,
  getAppliedFilters,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  updatePaginationKey,
  useAppSelector,
  useGetCategoriesMutation,
  getWorkspaceId,
  useCreateCategoriesMutation,
  CreateCategoryDropDown,
  useGetLoggedInUserType,
  CategoryFilterItem,
  getIsJTBDTourActive,
  getCurrentTooltipIndex,
  getCurrentTooltipId,
} from '@zonofi/seller-rtk-store';
import { TextField } from '@mui/material';
import {
  CategoryList,
  CategoryObj,
  CategoryItem,
  CategorySearchCard,
} from '@zonofi/commerce-products-stack';
import { StyleSheet, Text, View } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Toast,
} from '@zonofi/seller-design-system';
import { Hoverable } from 'react-native-web-hover';
import { useLocation } from 'react-router-dom';
import { getConfigValue } from '@zonofi/common';
import './category-screen.scss';

export interface CategoryProps {
  setSelectedTab: React.Dispatch<number>;
  selectedTab: number;
  categoryFilters: CategoryFilterItem[];
}
interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}
type ExtendedCategory = {
  [key: string]: CategoryObj[];
};

export const CategoryScreen: React.FC<CategoryProps> = ({
  setSelectedTab,
  selectedTab,
  categoryFilters,
}) => {
  const [categoriesList, setCategoriesList] = useState<CategoryObj[]>([]);

  const [getCategories, categoriesResponse] = useGetCategoriesMutation();
  const [extendedIds, setExtendedIds] = useState<number[]>([]);
  const [rootCategoryList, setRootCategoryList] = useState<CategoryObj[]>();
  const [categorySearchEnterList, setCategorySearchEnterList] = useState<
    CategoryObj[]
  >([]);
  const [filteredCategoryList, setFilterCategoryList] = useState<CategoryObj[]>(
    []
  );

  const [createCategory, createCategoryResponse] =
    useCreateCategoriesMutation();
  const [categoryName, setCategoryName] = useState({
    value: '',
    error: false,
    errorType: '',
  });
  const [categoryCode, setCategoryCode] = useState({
    value: '',
    error: false,
    errorType: '',
  });
  const [description, setDescription] = useState({
    value: '',
    error: false,
    errorType: '',
  });

  const [showSearchCard, setShowSearchCard] = useState(true);
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const [popup, setPopup] = useState(false);
  const [popupEmpty, setPopupEmpty] = useState<boolean>(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const isJTBDTourActive = useAppSelector(getIsJTBDTourActive);
  const currentTooltipIndex = useAppSelector(getCurrentTooltipIndex);
  const currentTooltipId = useAppSelector(getCurrentTooltipId);

  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const [pageNo, setPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(20);
  const searchTerm = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const tabs = [
    { tabName: 'Products', tabIcon: '' },
    { tabName: 'Categories', tabIcon: '' },
  ];

  const [extendCategoryList, setExtendCategoryList] =
    useState<ExtendedCategory>({});

  const categoryColumnConfig = useAppSelector(getConfigByTableKey('category'));

  const categoryFileds: CreateCategoryDropDown = {
    categoryName: {
      id: 1,
      name: 'categoryName',
      label: 'Category Name',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryName({
          ...categoryName,
          value: val,
        });
      },
    },
    code: {
      id: 2,
      name: 'code',
      label: 'Code',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: true,
      onChange: (val) => {
        setCategoryCode({
          ...categoryCode,
          value: val,
        });
      },
    },
    description: {
      id: 3,
      name: 'description',
      label: 'Description',
      placeholder: '',
      disabled: false,
      errorType: '',
      required: false,
      onChange: (val) => {
        setDescription({
          ...description,
          value: val,
        });
      },
    },
  };

  const inputItem = {
    categoryName: categoryName,
    code: categoryCode,
    description: description,
  };

  const inputMethods = {
    categoryName: setCategoryName,
    code: setCategoryCode,
    description: setDescription,
  };

  const getData = () => {
    getCategories({
      workspaceId,
      sellerWorkspaceId,
      pageSize: pageDetails,
      pageNo: pageNo,
      toplevelOnly: false,
      includeProductCount: true,
      sortOrder: sortBy,
    });
  };

  const returnChildernData = (category: CategoryObj) => {
    let categoriesObjData: CategoryItem = {};
    categoriesResponse?.data?.individualCategories?.forEach((item) => {
      categoriesObjData = {
        ...categoriesObjData,
        [item?.id]: {
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
        },
      };
    });
    const children = category?.childrenData?.map((item) => {
      const selected = categoriesResponse?.data?.individualCategories?.find(
        (x) => x?.id === item?.id
      );
      return {
        id: item?.id,
        categoryName: categoriesObjData[item?.id]?.categoryName,
        categoryCode: categoriesObjData[item?.id]?.categoryCode,
        childrenData: selected?.children?.map((x) => categoriesObjData[x?.id]),
        productCount: item?.productCount,
        parentId: category?.id,
        parentData: categoriesObjData[category.id] ?? null,
      };
    });
    return children;
  };

  React.useEffect(() => {
    if (
      categoriesResponse?.data &&
      categoriesResponse?.isSuccess &&
      !_.isEmpty(categoriesResponse?.data?.individualCategories)
    ) {
      let categoriesObjData: CategoryItem = {};
      categoriesResponse?.data?.individualCategories?.forEach((item) => {
        categoriesObjData = {
          ...categoriesObjData,
          [item?.id]: {
            id: item?.id,
            categoryName: item?.name,
            categoryCode: item?.categoryCode,
            productCount: item?.productsCount,
            description: item?.description ?? '',
            childData: item?.children,
          },
        };
      });
      const categoriesRoots =
        categoriesResponse?.data?.individualCategories?.map((item) => ({
          id: item?.id,
          categoryName: item?.name,
          categoryCode: item?.categoryCode,
          productCount: item?.productsCount,
          childrenData: item?.children?.map((x) => categoriesObjData[x?.id]),
          description: item?.description,
          parentId: item?.id,
          parentData: categoriesObjData[item?.parentId] ?? null,
        }));

      let extendCategoryList: ExtendedCategory = {};

      categoriesRoots?.forEach((item) => {
        if (item?.childrenData?.length > 0) {
          extendCategoryList = {
            ...extendCategoryList,
            [item?.id]: returnChildernData(item),
          };
        }
      });
      const rootCategories: CategoryObj[] = categoriesRoots?.filter(
        (x) => x?.parentData === null
      );

      setExtendCategoryList(extendCategoryList);
      setRootCategoryList(rootCategories);

      const extendedIds = categoriesRoots
        ?.filter((x) => x?.childrenData?.length > 0)
        ?.map((y) => y.id);

      let results: CategoryObj[] = [];
      const getSubCategoriesRecursively = (category: CategoryObj) => {
        results = [...results, category];
        if (
          extendedIds.includes(category.id) &&
          extendCategoryList[category.id]
        ) {
          extendCategoryList[category.id]?.forEach(
            (subCategory: CategoryObj) => {
              getSubCategoriesRecursively(subCategory);
            }
          );
        }
      };

      rootCategories?.forEach((item) => {
        getSubCategoriesRecursively(item);
      });
      setExtendedIds(extendedIds);

      setCategoriesList(results?.filter((x) => !_.isUndefined(x)));
    }
  }, [categoriesResponse]);

  useEffect(() => {
    let results: CategoryObj[] = [];
    const getSubCategoriesRecursively = (category: CategoryObj) => {
      results = [...results, category];
      if (
        extendedIds.includes(category.id) &&
        extendCategoryList[category.id]
      ) {
        extendCategoryList[category.id]?.forEach((subCategory: CategoryObj) => {
          getSubCategoriesRecursively(subCategory);
        });
      }
    };
    rootCategoryList?.forEach((item) => {
      getSubCategoriesRecursively(item);
    });

    setCategoriesList(results?.filter((x) => !_.isUndefined(x)));
  }, [extendedIds]);

  useEffect(() => {
    if (!_.isEmpty(categorySearchEnterList)) {
      const categorySearchEnterIds = categorySearchEnterList?.map((x) => x?.id);
      const filteredList = categoriesList?.filter((x) =>
        categorySearchEnterIds?.includes(x?.id)
      );
      setCategorySearchEnterList(filteredList);
    }
  }, [categoriesList]);

  useEffect(() => {
    if (createCategoryResponse?.data && createCategoryResponse?.isSuccess) {
      setCategoryName({
        error: false,
        value: '',
        errorType: '',
      });
      setCategoryCode({
        error: false,
        value: '',
        errorType: '',
      });
      setDescription({
        error: false,
        value: '',
        errorType: '',
      });
      setPopup(false);
      getData();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Category Created Successfully',
        title: ToastType.SUCCESS,
      });
    }
  }, [createCategoryResponse]);

  React.useEffect(() => {
    if (searchTerm.length === 0) {
      setCategorySearchEnterList([]);
    }
  }, [searchTerm]);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const handleSearch = (key: string) => {
    const searchKey = searchTerm?.toLowerCase();
    const filteredList = categoriesList?.filter(
      (x) =>
        x?.categoryName?.toLowerCase()?.includes(searchKey) ||
        x?.categoryCode?.toLowerCase()?.includes(searchKey) ||
        x?.parentData?.categoryName?.toLowerCase()?.includes(searchKey) ||
        x?.parentData?.categoryCode?.toLowerCase()?.includes(searchKey)
    );
    if (key === 'Enter' && searchKey?.length > 2) {
      setCategorySearchEnterList(filteredList);
    } else if (key === 'search') {
      setFilterCategoryList(filteredList);
    }
  };

  useEffect(() => {
    if (searchTerm?.length > 2) {
      setShowSearchCard(true);
      handleSearch('search');
    } else if (searchTerm?.length > 0) {
      setShowSearchCard(false);
    }
  }, [workspaceId, searchTerm]);

  const handleKeyEnter = () => {
    handleSearch('Enter');
    setShowSearchCard(false);
  };

  useEffect(() => {
    setPageNo(1);
  }, [searchTerm, Object.keys(appliedFilters)?.length]);

  useEffect(() => {
    getData();
  }, [
    sellerWorkspaceId,
    pageDetails,
    pageNo,
    sortBy,
    sortDirection,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  const renderSearchCard = (item: CategoryObj, searchKey: string) => {
    return (
      <CategorySearchCard
        name={highlight(item?.categoryName ?? '-', searchKey)}
        code={highlight(item?.categoryCode ?? '-', searchKey)}
        parent={item?.parentData?.categoryName ?? 'root'}
        products={item?.productCount ?? 0}
      />
    );
  };

  const isButtonEnabled =
    categoryName?.value?.length > 2 && categoryCode?.value?.length > 2;

  const createCategoryPopup = ({ popup, setPopup }) => (
    <div className="create-category-popup">
      <Hoverable>
        {({ hovered }) => (
          <CustomPopUp
            open={popup}
            onOpen={() => setPopup(true)}
            onClose={() => setPopup(false)}
            icon={
              <View
                style={[
                  styles.buttonStyle,
                  {
                    width: 160,
                    backgroundColor: hovered || popup ? '#e8f4fb' : '#e8f4fb',
                    borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                  },
                ]}
              >
                <AddCircleOutlineIcon
                  sx={{ height: 20, width: 20, color: '#32A7E8' }}
                />
                {currentTooltipIndex === 0 &&
                  currentTooltipId === 'add-category' &&
                  isJTBDTourActive && (
                    <CustomBeacon style={{ top: '30%', left: '80%' }} />
                  )}
                <Text
                  style={{
                    color: '#33A7E8',
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font16,
                    ...globalStyles.mB3,
                    ...globalStyles.mL4,
                    ...globalStyles.mR4,
                  }}
                >
                  Add Category
                </Text>
                <img src={SHARED_SVGS.ArrowDownBlue} alt="" />
              </View>
            }
            iconStyles={{
              marginHorizontal: 2,
              marginVertical: 4,
              fontFamily: theme.fontConfig.bold.fontFamily,
              color: colors.steelBlue.color,
              cursor: 'pointer',
              flexDirection: 'row',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              borderRadius: 4,
              backgroundColor: 'inherit',
            }}
            event="click"
            arrow={false}
            position={['bottom left', 'bottom right']}
            content={
              <View
                style={[
                  {
                    borderColor: colors.chineseWhite.primary,
                    backgroundColor: '#fff',
                  },
                  styles.modelContainer,
                ]}
              >
                <Text
                  style={[
                    {
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.semiBold.fontFamily,
                      marginBottom: 16,
                    },
                  ]}
                >
                  Add Category
                </Text>
                <View style={{ flexDirection: 'column' }}>
                  {Object.keys(categoryFileds)?.map((key, index) => {
                    const item = categoryFileds[key];
                    return (
                      <View style={{ marginBottom: 16 }}>
                        <TextField
                          variant="outlined"
                          inputProps={{
                            style: { fontSize: 13 },
                            maxLength: 100,
                          }}
                          InputLabelProps={{ style: { fontSize: 13 } }}
                          InputProps={{
                            sx: { borderRadius: '10px' },
                          }}
                          label={item?.label}
                          name={item?.name}
                          id={item?.name}
                          key={item?.id}
                          placeholder={item?.placeholder}
                          required={item?.required}
                          onChange={(e) => item.onChange(e?.target?.value)}
                          value={inputItem[item?.name]?.value}
                          onBlur={() => {
                            const isEmpty = _.isEmpty(
                              inputItem[item?.name]?.value
                            );
                            const isInvalid =
                              inputItem[item?.name]?.value?.length < 3;
                            const error = isEmpty || isInvalid;
                            const errorType = isEmpty
                              ? 'required'
                              : isInvalid
                                ? 'invalid'
                                : '';
                            item?.name !== 'description' &&
                              inputMethods[item?.name]({
                                value: inputItem[item?.name]?.value,
                                error,
                                errorType,
                              });
                          }}
                          disabled={item?.disabled}
                          style={{
                            flex: 1,
                            marginLeft: 5,
                            marginRight: 5,
                            borderRadius: 6,
                            fontFamily: theme.fontConfig.regular.fontFamily,
                          }}
                          error={inputItem[item?.name]?.error}
                          helperText={
                            inputItem[item?.name]?.errorType === 'required'
                              ? 'Required field'
                              : inputItem[item?.name]?.errorType === 'invalid'
                                ? 'Invalid'
                                : null
                          }
                        />
                      </View>
                    );
                  })}

                  <View style={styles.button2}>
                    <Button
                      variant={'gradient'}
                      text={'Add'}
                      onPress={() => {
                        createCategory({
                          workspaceId,
                          sellerWorkspaceId,
                          languageCode: 'en',
                          name: categoryName.value,
                          categoryCode: categoryCode.value,
                          description: description.value,
                        });
                      }}
                      disabled={!isButtonEnabled}
                      style={styles.buttonContainer}
                      gradientColors={
                        isButtonEnabled
                          ? Object.values(theme.gradientButton)
                          : ['#999', '#999']
                      }
                      textStyle={[
                        styles.buttonText,
                        { fontFamily: theme.fontConfig.regular.fontFamily },
                      ]}
                    />
                  </View>
                </View>
              </View>
            }
          />
        )}
      </Hoverable>
    </div>
  );

  const renderTotalCount = () => (
    <Text
      style={{
        ...theme.fontConfig.regular,
        fontSize: 16,
        ...globalStyles.mR8,
      }}
    >{`(${categoriesResponse?.data?.categoriesCount ?? 0}) Categories`}</Text>
  );

  useEffect(() => {
    if (location?.state && location?.state?.selectedTab === 0) {
      setSelectedTab(0);
    }
  }, [location]);

  const isListEmpty = () => {
    if (_.isEmpty(categorySearchEnterList) && searchTerm?.length < 2) {
      return categoriesList.length === 0;
    } else {
      return categorySearchEnterList.length === 0;
    }
  };

  return (
    <LinearGradientCard
      colors={Object.values(theme.table.linearGradient)}
      cardStyle={{
        borderRadius: 4,
        overflow: 'hidden',
        height: '100%',
        width: '100%',
      }}
    >
      <div
        className="category-header-section"
        style={{
          paddingLeft: 12,
          paddingRight: 12,
          boxSizing: 'border-box',
        }}
      >
        <CustomHeader
          left={['heading', 'newTabs']}
          right={
            selectedTab === 0
              ? ['other']
              : ['search', 'break', 'other', 'break', 'text']
          }
          heading={{ text: '' }}
          pagination={{
            startRecord: 0,
            endRecord: categoriesResponse?.data?.categoriesCount ?? 0,
            totalRecords: categoriesResponse?.data?.categoriesCount ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              categoriesResponse?.data?.categoriesCount / pageDetails
            ),
            setPageSize: onSelectPage,
            pageSize: pageDetails,
          }}
          filter={{}}
          tabs={{
            setSelectedTab: setSelectedTab,
            selectedTab: selectedTab,
            tabContent: tabs,
            tabButtonContainerStyles: {
              paddingLeft: 0,
              marginLeft: 0,
              paddingBottom: 0,
            },
            tabTextStyle: {
              fontSize: '16px',
              lineHeight: '22px',
            },
            tabButtonStyle: {},
          }}
          subHeading={{ text: '' }}
          search={{
            handleKeyEnter: handleKeyEnter,
            renderSearchCard: renderSearchCard,
            searchData: filteredCategoryList,
            showSearchCard: showSearchCard,
            placeholderText: 'Search by Category Name, Category Code ....',
            isLoading: false,
          }}
          customHeight={58}
          iconViewColor={theme.table.linearGradient.primary}
          textJsxElement={renderTotalCount()}
          extraJSXElements={
            isZonoDigital &&
            loggedInUserType === 'principal' && [
              createCategoryPopup({ popup, setPopup }),
            ]
          }
        />
        <AppliedSmartFilterView />
      </div>
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          zIndex: -1,
          flex: 1,
        }}
      >
        {categoriesResponse?.isLoading ||
        categoriesResponse?.isUninitialized ? (
          <View style={{ display: 'flex', flex: 1 }}>
            <TableSkeleton columnCount={5} />
          </View>
        ) : isListEmpty() ? (
          searchTerm ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoSearchResultsImage}
              heading={'No Search Results Found'}
              text={
                'We couldn’t find any categories matching your search. Try a different keyword.'
              }
              textContainerStyles={{
                width: '320px',
              }}
            />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoCategoryImage}
              text={'No categories added yet, would you like to add now?'}
              button={createCategoryPopup({
                popup: popupEmpty,
                setPopup: setPopupEmpty,
              })}
            />
          )
        ) : (
          <CategoryList
            data={
              _.isEmpty(categorySearchEnterList) && searchTerm?.length < 2
                ? categoriesList
                : categorySearchEnterList
            }
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            sortBy={sortBy}
            columnConfig={categoryColumnConfig}
            loadData={getData}
            setToastMsg={setToastMsg}
            setExtendedIds={setExtendedIds}
            extendedIds={extendedIds}
            setSelectedTab={setSelectedTab}
            categoryFilters={categoryFilters}
          />
        )}
      </LinearGradientCard>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </LinearGradientCard>
  );
};

const styles = StyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
  },
  button2: {
    height: 42,
    width: '100%',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    borderRadius: 6,
    height: 42,
    width: 364,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
  },
  modelContainer: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2, // This is for Android
    display: 'flex',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: 6,
    borderStyle: 'solid',
    width: 392,
    height: 'auto',
    padding: 8,
  },
});
