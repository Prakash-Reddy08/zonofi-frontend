import React from 'react';
import { useSegmentDetails } from './hooks/use-segment-details';
import './segment-details-screen.scss';
import { SegmentDetailsHeader } from '@zonofi/commerce-customers-stack';
import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { v4 as uuidv4 } from 'uuid';
import {
  ListInputItemOptions,
  SiftScreenEnum,
  updateActionToastDataVisibility,
  dispatch,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Chips,
  ChipsListItem,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
  ToastNew,
  globalStyles,
} from '@zonofi/shared';
import {
  GetString,
  ZoCustomerDetails,
  ZoInputText,
  ZoInputTextArea,
  ZoSelect,
} from '@zonofi/zo-components';
import { Button, Tooltip } from '@mui/material';
import _ from 'lodash';
import { titleTruncate } from '@zonofi/common';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

export const SegmentDetailsScreen: React.FC = () => {
  const {
    fromSegmentCreation,
    onChange,
    segmentDetailsState,
    onCreateSegment,
    onUpdateSegment,
    metricOptions,
    goToSegmentList,
    isEdit,
    setIsEdit,
    getPrimaryButtonStatus,
    totalCount,
    startRecord,
    endRecord,
    pageNo,
    setPageNo,
    pageSize,
    onSelectPage,
    columns,
    segmentCustomersData,
    handleKeyEnter,
    onClearSearch,
    isSearchEntered,
    getMetricOperator,
    applyFilters,
    segmentFilterdCustomerData,
    applyFilterButttonStatus,
    handleDragEnd,
    selectedTab,
    setSelectedTab,
    tabs,
    algoOptions,
    selectedAlgoType,
    setSelectedAlgoType,
    getAlgoDescription,
    actionToastData,
  } = useSegmentDetails();

  const toReadableText = (str) => {
    if (!str) return '';
    return str
      .toLowerCase()
      .split('_')
      .join(' ')
      .replace(/^\w/, (char) => char.toUpperCase());
  };

  const toConstantCase = (str) => {
    if (!str) return '';

    return str
      .trim()
      .replace(/\s+/g, '_') // spaces → underscores
      .toUpperCase();
  };

  const getColumnData = () => {
    return segmentCustomersData?.data?.map((item, index) => {
      const segmentsChips: ChipsListItem[] =
        item.segments && item.segments?.length > 0
          ? item.segments?.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      const routeChips: ChipsListItem[] =
        item?.routes && item?.routes?.length > 0
          ? item?.routes?.map((route) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: route,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      return {
        customerName: (
          <ZoCustomerDetails
            customer={{
              id: item?.customerId,
              companyName: item?.customerFirmName,
              customerName: item?.customerName || 'N/A',
              mobileNumber: item?.mobileNumber || '+XXXXX XXXXX',
              address: '',
              invitationNotSent: false,
              invitationSent: false,
              newEntry: false,
              isLocked: false,
            }}
            index={index}
            onClick={() => {}}
          />
        ),
        customerCode: item?.distributorCode,
        routes: <Chips tags={routeChips} fontSize="14px" />,
        segments: <Chips tags={segmentsChips} fontSize="14px" />,
      };
    });
  };

  const getFilteredCoumnData = () => {
    return segmentFilterdCustomerData?.data?.map((item, index) => {
      const segmentsChips: ChipsListItem[] =
        item.segments && item.segments?.split(',')?.length > 0
          ? item.segments?.split(',')?.map((segment) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: segment,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];

      const routeChips: ChipsListItem[] =
        item?.routes && item?.routes?.split(',')?.length > 0
          ? item?.routes?.split(',')?.map((route) => ({
              backgroundColor: '#F5F5F5',
              color: '#000',
              text: route,
            }))
          : [
              {
                backgroundColor: 'transparent',
                color: '#000',
                text: 'N.A',
              },
            ];
      return {
        customerName: (
          <ZoCustomerDetails
            customer={{
              id: item?.customerId,
              companyName: item?.customerFirmName,
              customerName: item?.customerName || 'N/A',
              mobileNumber: item?.mobileNumber || '+XXXXX XXXXX',
              address: '',
              invitationNotSent: false,
              invitationSent: false,
              newEntry: false,
              isLocked: false,
            }}
            index={index}
            onClick={() => {}}
          />
        ),
        customerCode: (
          // <Tooltip
          //   title={item?.customerCode}
          //   componentsProps={{
          //     tooltip: {
          //       sx: {
          //         fontSize: '12px',
          //         padding: '5px 10px',
          //       },
          //     },
          //   }}
          // >
          <GetString text={titleTruncate(item?.customerCode, 24)} />
          // </Tooltip>
        ),
        routes: <Chips tags={routeChips} />,
        segments: <Chips tags={segmentsChips} />,
      };
    });
  };

  return (
    <div className="dynamic-segment-details">
      <SegmentDetailsHeader
        onCreateSegment={onCreateSegment}
        onUpdateSegment={onUpdateSegment}
        getPrimaryButtonStatus={getPrimaryButtonStatus}
        fromSegmentEdit={!fromSegmentCreation}
        setIsEdit={setIsEdit}
        isEdit={isEdit}
        goToSegmentList={goToSegmentList}
        segmentDetailsState={segmentDetailsState}
      />
      <div className="dynamic-segment-details-container">
        <div className="dynamic-segment-customer">
          <div style={{ ...globalStyles.pL16, ...globalStyles.pR12 }}>
            <CustomHeader
              left={['heading']}
              right={['search', 'filter', 'break', 'pagination']}
              pagination={{
                startRecord: startRecord,
                endRecord: endRecord,
                totalRecords: totalCount,
                setPageNo: setPageNo,
                pageNo: pageNo,
                lastPage: Math.ceil(totalCount / pageSize),
                pageSize: pageSize,
                setPageSize: onSelectPage,
              }}
              heading={{
                text: `${
                  segmentFilterdCustomerData?.data &&
                  segmentFilterdCustomerData?.data?.length > 0
                    ? segmentFilterdCustomerData?.data?.length
                    : ''
                } Customers`,
              }}
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.segmentRoutes,
                  ListInputItemOptions.segments,
                ],
              }}
              search={{
                handleKeyEnter: handleKeyEnter,
                renderSearchCard: () => null,
                onCancelSearch: onClearSearch,
                searchData: [],
                showSearchCard: false,
                isLoading: false,
                showEnterIcon: true,
                placeholderText: 'Search by Customer Name, Customer Code',
              }}
              SiftScreenType={SiftScreenEnum.SEGMENTS_DETAILS_SCREEN}
            />
          </div>
          <AppliedSiftFilterView />
          <div className="dynamic-segments-customer-table-view">
            {segmentCustomersData?.isLoading ||
            segmentFilterdCustomerData?.isLoading ? (
              <div className="dynamic-segments-table-loading-view">
                <TableSkeleton columnCount={4} />
              </div>
            ) : (segmentCustomersData?.data?.length === 0 ||
                segmentFilterdCustomerData?.data?.length === 0) &&
              isSearchEntered ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSearchResultsImage}
                heading={'No Search Results Found'}
                text={
                  'We couldn’t find any customers matching your search. Try a different keyword.'
                }
                textContainerStyles={{
                  width: '380px',
                }}
              />
            ) : (segmentCustomersData?.data?.length === 0 &&
                _.isUndefined(segmentFilterdCustomerData?.data)) ||
              segmentFilterdCustomerData?.data?.length === 0 ||
              (_.isUndefined(segmentCustomersData?.data) &&
                _.isUndefined(segmentFilterdCustomerData?.data)) ? (
              segmentCustomersData?.data?.length === 0 ||
              segmentFilterdCustomerData?.data?.length === 0 ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoSegmentsImage}
                  heading={'No Customers Found!'}
                  text={
                    'No customers were found matching the applied filters. Please try using different filter criteria.'
                  }
                  textContainerStyles={{
                    width: '380px',
                  }}
                />
              ) : (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.FilterIconLarge}
                  heading={'No Filters Applied Yet!'}
                  text={
                    'Start by applying one or more filters to create your dynamic customer segment. Once filters are added, matching customers will appear here.'
                  }
                  textContainerStyles={{
                    width: '380px',
                  }}
                />
              )
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={
                  segmentFilterdCustomerData?.data?.length > 0
                    ? getFilteredCoumnData()
                    : getColumnData() || []
                }
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                  backgroundColor: '#fff',
                }}
                wrapperClassName={'fixActionColumn customer-data-table'}
              />
            )}
          </div>
        </div>

        <div className="dynamic-segment-rules">
          <GetString
            text={
              fromSegmentCreation
                ? 'Create Dynamic Segments'
                : 'Edit dynamic Segments'
            }
            fontSize="16px"
            fontStyle="semibold"
            style={{
              ...globalStyles.mB16,
              ...globalStyles.mT16,
              ...globalStyles.mL2,
            }}
          />
          <div className="dynamic-segment-rules-scroll">
            <div className="dynamic-segment-rules-card">
              <div>
                <GetString
                  text={'Details'}
                  fontSize="14px"
                  fontStyle="semibold"
                  style={{ lineHeight: '20px' }}
                />

                <GetString
                  text={'Define the label and description for the segment'}
                  fontSize="12px"
                  fontColor="#8C8C8C"
                  style={{ lineHeight: '16px' }}
                />
              </div>

              {isEdit || fromSegmentCreation ? (
                <>
                  <ZoInputText
                    name="Name"
                    value={segmentDetailsState.name}
                    title="Name"
                    inputFieldProps={{
                      name: 'Name',
                      value: segmentDetailsState.name,
                      onChange: (e) => onChange('name', e?.target?.value),
                      style: {
                        width: '100%',
                      },
                    }}
                    placeholder="Enter Name"
                    required={true}
                    customZoInputContainerTitle={{
                      paddingBottom: 2,
                      marginBottom: 2,
                      fontWeight: 500,
                      lineHeight: '20px',
                      fontFamily: 'Segoe-UI-VF',
                    }}
                    onBlur={() => {}}
                  />

                  <ZoInputTextArea
                    value={segmentDetailsState.description}
                    placeholder={`Enter Description`}
                    title="Description"
                    maxRows={4}
                    onChange={(e) => {
                      onChange('description', e.target.value);
                    }}
                    inputFieldProps={{
                      value: segmentDetailsState.description,
                      maxLength: 250,
                    }}
                    inputTextAreaStyle={{
                      height: 'auto',
                      minHeight: '60px',
                      overflow: 'scroll',
                    }}
                    required={true}
                  />
                </>
              ) : (
                <>
                  <div>
                    <GetString
                      text={'Name*'}
                      fontSize="12px"
                      fontColor="#8C8C8C"
                      style={{ lineHeight: '16px' }}
                    />
                    <GetString
                      text={segmentDetailsState?.name}
                      fontSize="14px"
                      style={{ lineHeight: '20px' }}
                    />
                  </div>
                  <div>
                    <GetString
                      text={'Description*'}
                      fontSize="12px"
                      fontColor="#8C8C8C"
                      style={{ lineHeight: '16px' }}
                    />
                    <GetString
                      text={segmentDetailsState?.description}
                      fontSize="14px"
                      style={{ lineHeight: '20px' }}
                    />
                  </div>
                </>
              )}
            </div>
            <div
              className="dynamic-segment-rules-card"
              style={{ height: 'inherit' }}
            >
              <div>
                <GetString
                  text={'Filter'}
                  fontSize="14px"
                  fontStyle="semibold"
                  style={{ lineHeight: '20px' }}
                />

                <GetString
                  text={'Add Segment filters to get the report'}
                  fontSize="12px"
                  fontColor="#8C8C8C"
                  style={{ lineHeight: '16px' }}
                />
              </div>

              {isEdit || fromSegmentCreation ? (
                <>
                  <div className="segment-rules-tabs">
                    {tabs?.map((tab, index) => (
                      <div
                        className={`segment-rules-tab ${selectedTab === tab ? 'segment-rules-tab-active' : 'segment-rules-tab-inactive'}`}
                        onClick={() => {
                          setSelectedTab(tab);
                        }}
                      >
                        {index === 0 ? (
                          <SHARED_SVGS.FilterIcon />
                        ) : (
                          <img src={SHARED_SVGS.AlgorithmIcon} />
                        )}
                        <GetString text={tab} fontSize="14px" />
                      </div>
                    ))}
                  </div>

                  {selectedTab === 'Create Rule' ? (
                    <>
                      <DragDropContext onDragEnd={handleDragEnd}>
                        <Droppable droppableId="segmentRules">
                          {(provided) => (
                            <div
                              className="segment-rules-container"
                              {...provided.droppableProps}
                              ref={provided.innerRef}
                            >
                              {segmentDetailsState?.segmentRules?.map(
                                (rules, index) => {
                                  return (
                                    <>
                                      <Draggable
                                        key={rules.id}
                                        draggableId={rules.id}
                                        index={index}
                                      >
                                        {(provided, snapshot) => (
                                          <div
                                            className={`segment-rules-item ${
                                              snapshot.isDragging
                                                ? 'dragging'
                                                : ''
                                            }`}
                                            ref={provided.innerRef}
                                            {...provided.draggableProps}
                                            {...provided.dragHandleProps}
                                          >
                                            <img
                                              src={SHARED_SVGS.GroupIcon}
                                              style={{
                                                width: '20px',
                                                ...globalStyles.mT16,
                                              }}
                                              alt=""
                                            />
                                            <div
                                              style={{
                                                ...globalStyles.displayFlex,
                                                ...globalStyles.flexColumn,
                                                width: '100%',
                                                ...globalStyles.mL8,
                                                ...globalStyles.mR8,
                                                gap: '8px',
                                              }}
                                            >
                                              <ZoSelect
                                                title=""
                                                value={rules.metricName}
                                                options={metricOptions?.metricNames?.map(
                                                  (x) => ({
                                                    label: x?.label,
                                                    value: x?.label,
                                                  })
                                                )}
                                                placeholder="Select Filter"
                                                onSelectValue={(
                                                  selctedValue
                                                ) => {
                                                  const filteredSegments =
                                                    segmentDetailsState?.segmentRules?.map(
                                                      (item, ind) => {
                                                        if (index === ind) {
                                                          return {
                                                            ...item,
                                                            metricId:
                                                              metricOptions?.metricNames?.find(
                                                                (x) =>
                                                                  x?.label ===
                                                                  selctedValue
                                                              )?.value,
                                                            metricName:
                                                              selctedValue,
                                                          };
                                                        } else {
                                                          return item;
                                                        }
                                                      }
                                                    );
                                                  onChange(
                                                    'segmentRules',
                                                    filteredSegments
                                                  );
                                                }}
                                                customInputStyle={{
                                                  width: '100%',
                                                  backgroundColor: '#fff',
                                                }}
                                                required={true}
                                              />
                                              {metricOptions?.metrics?.[
                                                rules?.metricId
                                              ]?.requiresTimePeriod && (
                                                <ZoSelect
                                                  title=""
                                                  value={
                                                    rules?.metricPeriod &&
                                                    !_.isEmpty(
                                                      rules?.metricPeriod
                                                    )
                                                      ? `Last ${rules?.metricPeriod} Days`
                                                      : ''
                                                  }
                                                  options={
                                                    metricOptions?.metrics?.[
                                                      rules?.metricId
                                                    ]?.metricDays
                                                      ? metricOptions?.metrics?.[
                                                          rules?.metricId
                                                        ]?.metricDays?.map(
                                                          (x) => ({
                                                            label: x?.label,
                                                            value: x?.label,
                                                          })
                                                        )
                                                      : []
                                                  }
                                                  placeholder="Select Days"
                                                  onSelectValue={(
                                                    selctedValue
                                                  ) => {
                                                    const filteredSegments =
                                                      segmentDetailsState?.segmentRules?.map(
                                                        (item, ind) => {
                                                          if (index === ind) {
                                                            return {
                                                              ...item,
                                                              metricPeriod:
                                                                metricOptions?.metrics?.[
                                                                  rules
                                                                    ?.metricId
                                                                ]?.metricDays?.find(
                                                                  (x) =>
                                                                    x?.label ===
                                                                    selctedValue
                                                                )?.value,
                                                            };
                                                          } else {
                                                            return item;
                                                          }
                                                        }
                                                      );
                                                    onChange(
                                                      'segmentRules',
                                                      filteredSegments
                                                    );
                                                  }}
                                                  customInputStyle={{
                                                    width: '100%',
                                                    backgroundColor: '#fff',
                                                  }}
                                                  required={true}
                                                />
                                              )}

                                              <div
                                                style={{
                                                  ...globalStyles.displayFlex,
                                                  ...globalStyles.flexRowAlCenter,
                                                }}
                                              >
                                                <ZoSelect
                                                  title=""
                                                  value={
                                                    rules?.operator &&
                                                    !_.isEmpty(rules?.operator)
                                                      ? getMetricOperator(
                                                          rules?.operator
                                                        )
                                                      : ''
                                                  }
                                                  options={
                                                    metricOptions?.metrics?.[
                                                      rules?.metricId
                                                    ]?.metricOperator
                                                      ? metricOptions?.metrics?.[
                                                          rules?.metricId
                                                        ]?.metricOperator.map(
                                                          (x) => ({
                                                            label: x?.label,
                                                            value: x?.label,
                                                          })
                                                        )
                                                      : []
                                                  }
                                                  placeholder="Operator"
                                                  onSelectValue={(
                                                    selctedValue
                                                  ) => {
                                                    const filteredSegments =
                                                      segmentDetailsState?.segmentRules?.map(
                                                        (item, ind) => {
                                                          if (index === ind) {
                                                            return {
                                                              ...item,
                                                              operator:
                                                                metricOptions?.metrics?.[
                                                                  rules
                                                                    ?.metricId
                                                                ]?.metricOperator?.find(
                                                                  (x) =>
                                                                    x?.label ===
                                                                    selctedValue
                                                                )?.value,
                                                              ...(selctedValue ===
                                                              'In Between (-)'
                                                                ? {
                                                                    metricValue:
                                                                      '',
                                                                  }
                                                                : {
                                                                    valueFrom:
                                                                      '',
                                                                    valueTo: '',
                                                                  }),
                                                            };
                                                          } else {
                                                            return item;
                                                          }
                                                        }
                                                      );
                                                    onChange(
                                                      'segmentRules',
                                                      filteredSegments
                                                    );
                                                  }}
                                                  customInputStyle={{
                                                    width: '100%',
                                                    backgroundColor: '#fff',
                                                    marginRight: '6px',
                                                  }}
                                                  required={true}
                                                />
                                                {rules?.operator ===
                                                'BETWEEN' ? (
                                                  <div
                                                    style={{
                                                      ...globalStyles.displayFlex,
                                                      ...globalStyles.flexRowAlCenter,
                                                    }}
                                                  >
                                                    <div
                                                      style={{
                                                        width: '50%',
                                                        ...globalStyles.mL8,
                                                      }}
                                                    >
                                                      <ZoInputText
                                                        name="metricValueFrom"
                                                        value={
                                                          rules?.metricValue
                                                        }
                                                        inputFieldProps={{
                                                          name: 'metricValueFrom',
                                                          value:
                                                            rules?.valueFrom,
                                                          onChange: (e) => {
                                                            const filteredSegments =
                                                              segmentDetailsState?.segmentRules?.map(
                                                                (item, ind) => {
                                                                  if (
                                                                    index ===
                                                                    ind
                                                                  ) {
                                                                    return {
                                                                      ...item,
                                                                      valueFrom:
                                                                        e?.target?.value?.toString(),
                                                                    };
                                                                  } else {
                                                                    return item;
                                                                  }
                                                                }
                                                              );

                                                            onChange(
                                                              'segmentRules',
                                                              filteredSegments
                                                            );
                                                          },

                                                          type: 'number',
                                                        }}
                                                        min={1}
                                                        max={99999999999999}
                                                        required={true}
                                                        onFocus={() => {}}
                                                        onBlur={() => {}}
                                                        placeholder="From"
                                                        containerStyles={{
                                                          backgroundColor:
                                                            '#fff',
                                                        }}
                                                        customZoInputContainerTitle={{
                                                          paddingBottom: '2px',
                                                          fontWeight: 500,
                                                          lineHeight: '20px',
                                                          fontFamily:
                                                            'Segoe-UI-VF',
                                                        }}
                                                      />
                                                    </div>

                                                    <div
                                                      style={{
                                                        width: '50%',
                                                        ...globalStyles.mL8,
                                                      }}
                                                    >
                                                      <ZoInputText
                                                        name="metricValueTo"
                                                        value={rules?.valueTo}
                                                        inputFieldProps={{
                                                          name: 'metricValueTo',
                                                          value: rules?.valueTo,
                                                          onChange: (e) => {
                                                            const filteredSegments =
                                                              segmentDetailsState?.segmentRules?.map(
                                                                (item, ind) => {
                                                                  if (
                                                                    index ===
                                                                    ind
                                                                  ) {
                                                                    return {
                                                                      ...item,
                                                                      valueTo:
                                                                        e?.target?.value?.toString(),
                                                                    };
                                                                  } else {
                                                                    return item;
                                                                  }
                                                                }
                                                              );

                                                            onChange(
                                                              'segmentRules',
                                                              filteredSegments
                                                            );
                                                          },

                                                          type: 'number',
                                                        }}
                                                        min={1}
                                                        max={99999999999999}
                                                        required={true}
                                                        onFocus={() => {}}
                                                        onBlur={() => {}}
                                                        placeholder="To"
                                                        containerStyles={{
                                                          backgroundColor:
                                                            '#fff',
                                                        }}
                                                        customZoInputContainerTitle={{
                                                          paddingBottom: '2px',
                                                          fontWeight: 500,
                                                          lineHeight: '20px',
                                                          fontFamily:
                                                            'Segoe-UI-VF',
                                                        }}
                                                      />
                                                    </div>
                                                  </div>
                                                ) : (
                                                  <div
                                                    style={{
                                                      width: '40%',
                                                      ...globalStyles.mL8,
                                                    }}
                                                  >
                                                    <ZoInputText
                                                      name="metricValue"
                                                      value={rules?.metricValue}
                                                      inputFieldProps={{
                                                        name: 'metricValue',
                                                        value:
                                                          rules?.metricValue,
                                                        onChange: (e) => {
                                                          const filteredSegments =
                                                            segmentDetailsState?.segmentRules?.map(
                                                              (item, ind) => {
                                                                if (
                                                                  index === ind
                                                                ) {
                                                                  return {
                                                                    ...item,
                                                                    metricValue:
                                                                      e?.target?.value?.toString(),
                                                                  };
                                                                } else {
                                                                  return item;
                                                                }
                                                              }
                                                            );

                                                          onChange(
                                                            'segmentRules',
                                                            filteredSegments
                                                          );
                                                        },

                                                        type: 'number',
                                                      }}
                                                      min={1}
                                                      max={99999999999999}
                                                      required={true}
                                                      onFocus={() => {}}
                                                      onBlur={() => {}}
                                                      placeholder="Value"
                                                      containerStyles={{
                                                        backgroundColor: '#fff',
                                                      }}
                                                      customZoInputContainerTitle={{
                                                        paddingBottom: '2px',
                                                        fontWeight: 500,
                                                        lineHeight: '20px',
                                                        fontFamily:
                                                          'Segoe-UI-VF',
                                                      }}
                                                    />
                                                  </div>
                                                )}
                                              </div>
                                            </div>
                                            {segmentDetailsState?.segmentRules
                                              ?.length > 1 && (
                                              <SHARED_SVGS.DeleteIcon
                                                color={'#DD360C'}
                                                style={{
                                                  cursor: 'pointer',
                                                  width: '20px',
                                                  ...globalStyles.mT12,
                                                }}
                                                onClick={() => {
                                                  const newSegmentRules =
                                                    segmentDetailsState?.segmentRules?.filter(
                                                      (item, ind) =>
                                                        index !== ind
                                                    );
                                                  onChange(
                                                    'segmentRules',
                                                    newSegmentRules
                                                  );
                                                }}
                                              />
                                            )}
                                          </div>
                                        )}
                                      </Draggable>

                                      {segmentDetailsState?.segmentRules
                                        ?.length !==
                                        index + 1 && (
                                        <>
                                          <div className="segment-rules-hr-line" />
                                          <div
                                            style={{
                                              alignSelf: 'center',
                                              ...globalStyles.mB10,
                                            }}
                                          >
                                            <ZoSelect
                                              title=""
                                              value={
                                                rules?.groupOperator &&
                                                !_.isEmpty(rules?.groupOperator)
                                                  ? rules?.groupOperator
                                                  : 'AND'
                                              }
                                              options={[
                                                { label: 'AND', value: 'AND' },
                                                { label: 'OR', value: 'OR' },
                                              ]}
                                              placeholder=""
                                              selectInputStyle={{
                                                fontSize: '12px',
                                                fontFamily: 'Segoe-UI-SemiBold',
                                                paddingRight: '0px',
                                                border: 'none',
                                              }}
                                              onSelectValue={(selctedValue) => {
                                                const filteredSegments =
                                                  segmentDetailsState?.segmentRules?.map(
                                                    (item, ind) => {
                                                      if (index === ind) {
                                                        return {
                                                          ...item,
                                                          groupOperator:
                                                            selctedValue,
                                                        };
                                                      } else {
                                                        return item;
                                                      }
                                                    }
                                                  );
                                                onChange(
                                                  'segmentRules',
                                                  filteredSegments
                                                );
                                              }}
                                              customInputStyle={{
                                                width: '70px',
                                                height: '36px',
                                                marginTop: '-20px',
                                                backgroundColor: '#F0F0F0',
                                                borderRadius: '4px',
                                                fontSize: '12px',
                                                paddingRight: '0px',
                                                border: 'none',
                                                borderColor: 'transparent',
                                                //@ts-ignore
                                                '& .MuiSelect-select': {
                                                  paddingRight:
                                                    '0px !important',
                                                  borderColor:
                                                    'transparent !important',
                                                },
                                                //@ts-ignore
                                                '& .MuiOutlinedInput-input': {
                                                  paddingRight:
                                                    '0px !important',
                                                },
                                              }}
                                              fontSize={12}
                                              required={true}
                                            />
                                          </div>

                                          {/* <div className="segment-rules-operator">
                              <GetString
                                text={rules?.groupOperator}
                                fontSize="semi-bold"
                                style={{ ...globalStyles.mR4 }}
                              />
                              <img src={SHARED_SVGS.ArrowDownDark} />
                            </div> */}
                                        </>
                                      )}
                                    </>
                                  );
                                }
                              )}
                              {provided.placeholder}
                            </div>
                          )}
                        </Droppable>
                        <div style={{ alignSelf: 'center' }}>
                          <Button
                            variant="outlined"
                            startIcon={null}
                            onClick={() => {
                              applyFilters();
                            }}
                            disabled={!applyFilterButttonStatus}
                            sx={{
                              color: '#fff',
                              textTransform: 'none',
                              backgroundColor: !applyFilterButttonStatus
                                ? '#7EC8F1'
                                : '#32A7E8',
                              '&:hover': {
                                backgroundColor: '#32A7E8',
                                color: '#fff',
                              },
                              '&.Mui-disabled': {
                                color: '#fff',
                              },
                              fontSize: {
                                xs: 14,
                                sm: 14,
                                md: 14,
                                lg: 14,
                                xl: 16,
                              },
                            }}
                          >
                            <span className="primary-font-semibold">
                              Preview
                            </span>
                          </Button>
                        </div>
                      </DragDropContext>

                      <Button
                        variant="outlined"
                        startIcon={
                          <img
                            src={SHARED_SVGS.AddCircle}
                            width={18}
                            height={18}
                            alt=""
                          />
                        }
                        onClick={() => {
                          onChange('segmentRules', [
                            ...segmentDetailsState?.segmentRules,
                            {
                              id: uuidv4(),
                              metricId: '',
                              metricPeriod: '',
                              operator: '',
                              metricValue: '',
                              metricName: '',
                              groupOperator: 'AND',
                            },
                          ]);
                        }}
                        sx={{
                          color: '#33A7E8',
                          textTransform: 'none',
                          backgroundColor: '#e0f2fe',
                          borderColor: '#33A7E8',
                          width: '135px',
                          fontSize: {
                            xs: 14,
                            sm: 14,
                            md: 14,
                            lg: 14,
                            xl: 16,
                          },
                        }}
                      >
                        <span className="primary-font-semibold">
                          Add Filter
                        </span>
                      </Button>
                    </>
                  ) : (
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumn,
                      }}
                    >
                      <ZoSelect
                        title=""
                        options={algoOptions?.map((x) => ({
                          label: toReadableText(x),
                          value: toReadableText(x),
                          subValue: getAlgoDescription(x),
                        }))}
                        required={true}
                        value={toReadableText(selectedAlgoType)}
                        onSelectValue={(value) => {
                          setSelectedAlgoType(toConstantCase(value));
                        }}
                        customMenuItemStyles={{
                          maxWidth: '423px',
                        }}
                        placeholder={'Select Algorithm'}
                        disabled={false}
                      />
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                          gap: '4px',
                        }}
                      >
                        <img
                          src={SHARED_SVGS.InfoGrey}
                          style={{ width: 12, height: 12 }}
                        />
                        <GetString
                          text="Predictions improve automatically as more orders are recorded."
                          fontColor="#8C8C8C"
                          fontSize="12px"
                        />
                      </div>

                      <div
                        style={{ alignSelf: 'center', ...globalStyles.mT16 }}
                      >
                        <Button
                          variant="outlined"
                          startIcon={null}
                          onClick={() => {
                            applyFilters();
                          }}
                          disabled={_.isEmpty(selectedAlgoType)}
                          sx={{
                            color: '#fff',
                            textTransform: 'none',
                            backgroundColor: _.isEmpty(selectedAlgoType)
                              ? '#7EC8F1'
                              : '#32A7E8',
                            '&:hover': {
                              backgroundColor: '#32A7E8',
                              color: '#fff',
                            },
                            '&.Mui-disabled': {
                              color: '#fff',
                            },
                            fontSize: {
                              xs: 14,
                              sm: 14,
                              md: 14,
                              lg: 14,
                              xl: 16,
                            },
                          }}
                        >
                          <span className="primary-font-semibold">Preview</span>
                        </Button>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexColumn,
                  }}
                >
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                    }}
                  >
                    <GetString
                      text={`Type`}
                      fontSize="12px"
                      fontStyle={'semibold'}
                      fontColor="#8C8C8C"
                    />

                    <GetString
                      text={selectedTab}
                      fontSize="14px"
                      fontColor="#262626"
                    />
                  </div>
                  <div className="segment-rule-text">
                    {selectedTab === 'Create Rule' ? (
                      segmentDetailsState?.segmentRules?.map((rules, index) => (
                        <>
                          <GetString
                            text={`${
                              metricOptions?.metricNames?.find(
                                (x) => x?.value === rules?.metricId
                              )?.label
                            } ${getMetricOperator(rules.operator)} ${
                              rules.metricValue
                            }${
                              rules?.metricName ===
                              'Number of days since last order'
                                ? ''
                                : `in Last ${rules.metricPeriod} days`
                            }`}
                            fontSize="14px"
                            style={{
                              backgroundColor: '#F5F5F5',
                              border: '1px solid #D9D9D9',
                              padding: '4px 8px',
                              borderRadius: '4px',
                            }}
                          />
                          {segmentDetailsState?.segmentRules?.length !==
                            index + 1 && (
                            <GetString
                              text={rules.groupOperator}
                              fontSize="14px"
                              fontStyle="semibold"
                              style={{ ...globalStyles.mL8 }}
                            />
                          )}
                        </>
                      ))
                    ) : (
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                        }}
                      >
                        <GetString
                          text={`Rule`}
                          fontSize="12px"
                          fontStyle={'semibold'}
                          fontColor="#8C8C8C"
                        />

                        <GetString
                          text={toReadableText(selectedAlgoType)}
                          fontSize="14px"
                          fontColor="#262626"
                          style={{
                            backgroundColor: '#F5F5F5',
                            border: '1px solid #D9D9D9',
                            padding: '4px 8px',
                            borderRadius: '4px',
                          }}
                        />
                        <GetString
                          text={getAlgoDescription(selectedAlgoType)}
                          fontSize="12px"
                          fontColor="#595959"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {actionToastData.visibility && (
        <ToastNew
          open={actionToastData.visibility}
          type={actionToastData.type}
          onClose={() => dispatch(updateActionToastDataVisibility(false))}
          message={actionToastData.title}
        />
      )}
    </div>
  );
};
