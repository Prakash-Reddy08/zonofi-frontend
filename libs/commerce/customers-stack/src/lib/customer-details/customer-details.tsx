import React, { PropsWithChildren } from 'react';
import { useState, useEffect } from 'react';
import {
  colors,
  CustomSvg,
  DetailsItem,
  EmptySectionView,
  PriceLists,
  SHARED_SVGS,
} from '@zonofi/shared';
import {
  AssignedTeamMemberAction,
  CustomerDetailsData,
  customerDetailTeamMemberResponse,
  customerLifeCycleGroupObj,
  CustomerRoute,
  CustomerSegment,
  getActiveTourTooltipIndex,
  getIsTourActive,
  getWorkspaceId,
  useAppSelector,
  useDeleteTeamMemberOrCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { DetailsSection } from '@zonofi/shared';
import EStyleSheet from 'react-native-extended-stylesheet';
import { FormControl, Button } from '@mui/material';
import './customer-details.scss';
import { SVGS } from '@zonofi/commerce-design-system';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { ZoTooltip } from '@zonofi/zo-components';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import Tooltip from '@mui/material/Tooltip';
import { getFormattedAmount } from '@zonofi/common';
import { CustomerDetailsTooltip } from './cutomer-details-tooltip/customer-details-tooltip';

const getInitials = (name = '') => {
  if (!name) return ''; // Handle undefined names safely
  const words = name.trim().split(' ');
  return words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toUpperCase() // First letters of both words
    : name.substring(0, 2).toUpperCase(); // First two letters for single word
};

const getAvatarColor = (index: number) => {
  const colors = ['#E5EFFF', '#FDF7BC', '#FFE1D9', '#FEE2BE', '#F9D5FE'];
  return colors[index % colors.length]; // Cycle through colors safely
};

export interface CustomerDetailsProps {
  customerDetails: CustomerDetailsData;
  enableIcon?: boolean;
  setSegmentDrawerType?: React.Dispatch<
    React.SetStateAction<'remove' | 'assign' | null>
  >;
  setTab?: React.Dispatch<React.SetStateAction<number>>;
  closeDrawer?: () => void;
  setIsCustomerDetailsDrawerOpen?: React.Dispatch<
    React.SetStateAction<boolean>
  >;
  assignActionHandler?: (assignedTeamMember: AssignedTeamMemberAction) => void;
  handleGetCustomerDetails: () => void;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({
  customerDetails,
  setSegmentDrawerType,
  setTab,
  setIsCustomerDetailsDrawerOpen,
  assignActionHandler,
  handleGetCustomerDetails,
}) => {
  const [visibleTeams, setVisibleTeams] = useState(3);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [deleteTeamMeberReq] = useDeleteTeamMemberOrCustomerMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const isTourActive = useAppSelector(getIsTourActive);

  const activeTourStepIndex = useAppSelector(getActiveTourTooltipIndex);

  const handleToggleTeams = () => {
    setVisibleTeams(
      visibleTeams === customerTeamMembers.length
        ? 3
        : customerTeamMembers.length
    );
  };

  const handleOpenPopup = (index: number) => {
    setActiveIndex(index);
  };

  const handleClosePopup = () => {
    setActiveIndex(null);
  };

  // const handleConfirmDelete = (id: string, customerId: string) => {
  //   deleteTeamMeberReq({
  //     customerIds: [customerId],
  //     teamMemberIds: [id],
  //     workspaceId: workspaceId,
  //   });
  //   setActiveIndex(null);
  //   handleGetCustomerDetails();
  // };

  const handleConfirmDelete = (id: string, customerId: string) => {
    setActiveIndex(null);
    setCustomerTeamMembers((prevMembers) =>
      prevMembers.filter((member) => member.id !== id)
    );
    deleteTeamMeberReq({
      customerIds: [customerId],
      teamMemberIds: [id],
      workspaceId: workspaceId,
    })
      .unwrap()
      .catch((error) => {
        handleGetCustomerDetails();
      });
  };

  // Segement
  const [segments, setSegments] = useState<string[]>([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedSegmentIndex, setSelectedSegmentIndex] = useState(null);

  const segementCloseDialog = () => {
    setOpenDialog(false);
    setSelectedSegmentIndex(null);
  };

  // Conditional styles for selected segment
  const getSegmentStyle = (index: number) => ({
    backgroundColor: selectedSegmentIndex === index ? '#FCEBE7' : '#f0f0f0',
    border:
      selectedSegmentIndex === index
        ? '1px solid #DD360C'
        : '1px solid #f0f0f0',
  });

  const handleDeleteSegment = () => {
    if (selectedSegmentIndex !== null) {
      const updatedSegments = segments.filter(
        (_, index) => index !== selectedSegmentIndex
      );
      setSegments(updatedSegments);
    }
    segementCloseDialog();
  };

  // Routes
  const [routes, setRoutes] = useState<string[]>([]);

  const [customerRoutes, setCustomerRoutes] = useState<CustomerRoute[]>([]);
  const [customerSegments, setCustomerSegments] = useState<CustomerSegment[]>(
    []
  );
  const [customerLifeCycleGroupsList, setCustomerLifeCycleGroupsList] =
    useState<customerLifeCycleGroupObj[]>([]);
  console.log(customerLifeCycleGroupsList, 'return the customerLifeCycle');
  const [customerTeamMembers, setCustomerTeamMembers] = useState<
    customerDetailTeamMemberResponse[]
  >([]);

  const [openDialogRoute, setOpenDialogRoute] = useState(false);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(null);

  const routeCloseDialog = () => {
    setOpenDialogRoute(false);
    setSelectedRouteIndex(null);
  };

  // Conditional styles for selected segment
  const getRouteStyle = (index: number) => ({
    backgroundColor: selectedRouteIndex === index ? '#FCEBE7' : '#f0f0f0',
    border:
      selectedRouteIndex === index ? '1px solid #DD360C' : '1px solid #f0f0f0',
  });

  const handleDeleteRoute = () => {
    if (selectedRouteIndex !== null) {
      const updatedRoutes = routes.filter(
        (_, index) => index !== selectedRouteIndex
      );
      setRoutes(updatedRoutes);
    }
    routeCloseDialog();
  };

  // Handle 'Add Segment' click
  const handleAddSegment = () => {
    setSegmentDrawerType?.('assign');
    setIsCustomerDetailsDrawerOpen?.(false);
    setTab?.(1);
  };

  const handleAddRoutes = () => {
    setSegmentDrawerType?.('assign');
    setIsCustomerDetailsDrawerOpen?.(false);
    setTab?.(0);
  };

  const handleAddLifecycle = () => {
    setSegmentDrawerType?.('assign');
    setIsCustomerDetailsDrawerOpen?.(false);
    setTab?.(2);
  };

  const [visibleSegments, setVisibleSegments] = useState(3);

  useEffect(() => {
    const updateSegmentCount = () => {
      if (window.innerWidth < 1600) {
        setVisibleSegments(2);
      } else {
        setVisibleSegments(3);
      }
    };

    updateSegmentCount(); // Initial check
    window.addEventListener('resize', updateSegmentCount);

    return () => window.removeEventListener('resize', updateSegmentCount);
  }, []);

  const [visibleRoutes, setVisibleRoutes] = useState(3);

  useEffect(() => {
    const updateRouteCount = () => {
      if (window.innerWidth < 1600) {
        setVisibleRoutes(2);
      } else {
        setVisibleRoutes(3);
      }
    };

    updateRouteCount(); // Initial check
    window.addEventListener('resize', updateRouteCount);

    return () => window.removeEventListener('resize', updateRouteCount);
  }, []);

  const [visibleLifeCycle, setVisibleLifeCycle] = useState(3);
  useEffect(() => {
    const updateLifeCycleCount = () => {
      if (window.innerWidth < 1600) {
        setVisibleLifeCycle(2);
      } else {
        setVisibleLifeCycle(3);
      }
    };
    updateLifeCycleCount();
    window.addEventListener('resize', updateLifeCycleCount);
  });

  useEffect(() => {
    if (customerDetails?.routes && customerDetails?.routes?.length) {
      setCustomerRoutes((prev) => {
        const newRoutes = customerDetails?.routes?.filter(
          (route) => !prev.includes(route)
        );
        if (newRoutes) return [...prev, ...newRoutes];
        else return [...prev];
      });
    }
    if (customerDetails?.segments && customerDetails?.segments?.length) {
      setCustomerSegments((prev) => {
        const newSegments = customerDetails?.segments?.filter(
          (segment) => !prev.includes(segment)
        );
        if (newSegments) return [...prev, ...newSegments];
        else return [...prev];
      });
    }
    if (
      customerDetails?.customerLifeCycleGroups &&
      customerDetails?.customerLifeCycleGroups?.length
    ) {
      setCustomerLifeCycleGroupsList((prev) => {
        const newCustomerLifeCycle =
          customerDetails?.customerLifeCycleGroups?.filter(
            (eachCycle) => !prev.includes(eachCycle)
          );
        if (newCustomerLifeCycle) return [...prev, ...newCustomerLifeCycle];
        else return [...prev];
      });
    }
    if (customerDetails?.teamMembers && customerDetails?.teamMembers?.length) {
      // setCustomerTeamMembers(customerDetails?.teamMembers);
      setCustomerTeamMembers((prev) => {
        const teamMembers = customerDetails?.teamMembers?.filter(
          (teamMember) => !prev.includes(teamMember)
        );
        if (teamMembers) return [...prev, ...teamMembers];
        else return [...prev];
      });
    }
  }, [customerDetails]);

  const [copied, setCopied] = useState(false);
  const [copiedMobile, setCopiedMobile] = useState(false);
  const [copiedMobile2, setCopiedMobile2] = useState<boolean>(false);

  const copyMobileToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMobile(true);
    setTimeout(() => setCopiedMobile(false), 2000); // Reset after 2 seconds
  };

  const copyMobile2ToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMobile2(true);
    setTimeout(() => setCopiedMobile2(false), 2000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      })
      .catch((err) => {
        console.error('Failed to copy: ', err);
      });
  };

  const data = [
    {
      heading: 'Basic Details',
      value: (
        <div>
          <div className="row" style={styles.row}>
            <DetailsItem
              ellipsisEnabled={true}
              heading={'Company Name'}
              value={customerDetails?.companyName}
            />
            <DetailsItem
              heading={'Customer Name'}
              value={customerDetails?.name}
            />
          </div>
          <div className="row" style={styles.row}>
            <DetailsItem
              heading={'Phone Number'}
              value={
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>+91 {customerDetails?.phoneNumber?.substring(3)}</span>
                  <ZoTooltip
                    title={copiedMobile ? 'Copied!' : 'Copy'}
                    arrowDirection="top"
                    theme="light"
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        cursor: 'pointer',
                      }}
                      onClick={() =>
                        copyMobileToClipboard(
                          `+91 ${customerDetails?.phoneNumber?.substring(3)}`
                        )
                      }
                    >
                      {copiedMobile ? (
                        <>
                          <CheckIcon
                            style={{ color: '#589981', fontSize: '16px' }}
                          />
                          <span style={{ color: '#589981', fontSize: '14px' }}>
                            Copied!
                          </span>
                        </>
                      ) : (
                        <ContentCopyIcon
                          style={{ color: '#888', fontSize: '16px' }}
                        />
                      )}
                    </span>
                  </ZoTooltip>
                </div>
              }
            />
            <DetailsItem
              heading={'Phone Number 2'}
              value={
                customerDetails?.phoneNumber2?.length > 3 ? (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <span>
                      +91 {customerDetails?.phoneNumber2?.substring(3)}
                    </span>
                    <ZoTooltip
                      title={copiedMobile2 ? 'Copied!' : 'Copy'}
                      arrowDirection="top"
                      theme="light"
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          copyMobile2ToClipboard(
                            `+91 ${customerDetails?.phoneNumber2?.substring(3)}`
                          )
                        }
                      >
                        {copiedMobile2 ? (
                          <>
                            <CheckIcon
                              style={{ color: '#589981', fontSize: '16px' }}
                            />
                            <span
                              style={{ color: '#589981', fontSize: '14px' }}
                            >
                              Copied!
                            </span>
                          </>
                        ) : (
                          <ContentCopyIcon
                            style={{ color: '#888', fontSize: '16px' }}
                          />
                        )}
                      </span>
                    </ZoTooltip>
                  </div>
                ) : (
                  <span>-</span>
                )
              }
            />
          </div>
          <div className="row" style={styles.row}>
            <DetailsItem
              heading={'Email ID'}
              value={
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>{customerDetails?.emailId || '-'}</span>
                  {customerDetails?.emailId && (
                    <ZoTooltip
                      title={copied ? 'Copied!' : 'Copy'}
                      arrowDirection="top"
                      theme="light"
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          copyToClipboard(customerDetails?.emailId || '')
                        }
                      >
                        {copied ? (
                          <>
                            <CheckIcon
                              style={{ color: '#589981', fontSize: '16px' }}
                            />
                            <span
                              style={{ color: '#589981', fontSize: '14px' }}
                            >
                              Copied!
                            </span>
                          </>
                        ) : (
                          <ContentCopyIcon
                            style={{ color: '#888', fontSize: '16px' }}
                          />
                        )}
                      </span>
                    </ZoTooltip>
                  )}
                </div>
              }
            />
            <div className="width" style={styles.width}>
              <DetailsItem
                heading={'Customer Code'}
                value={customerDetails?.customerCode}
              />
            </div>
          </div>
          <div className="row" style={styles.row}>
            <DetailsItem
              heading={'Language'}
              value={customerDetails?.language || '-'}
            />
            <CustomerDetailsItem
              heading={'Source'}
              value={customerDetails?.importSource || '-'}
              tooltipKey="source"
            />
          </div>
        </div>
      ),
      divider: true,
    },
    {
      heading: 'Price List',
      value: (
        <CustomerDetailsEmptySection
          dataKey="priceList"
          data={customerDetails?.priceLists || []}
        >
          <PriceLists
            title="Price Lists"
            items={
              customerDetails?.priceLists?.map((item) => {
                return {
                  subtitle: item?.criteria || '',
                  title: item?.name || item?.code || '',
                  date: item?.createdDate,
                  status: item?.isActive ? 'Active' : 'Expired',
                };
              }) || []
            }
          />
        </CustomerDetailsEmptySection>
      ),
      divider: true,
      tooltip: 'priceList',
    },
    {
      heading: 'Address',
      value: (
        <div className="otherDetails_address" style={{ paddingTop: '8px' }}>
          <h3 style={{ fontFamily: 'Segoe-UI' }}>Physical Address</h3>
          <CustomerDetailsEmptySection
            dataKey="physicalAddress"
            data={
              customerDetails?.address ||
              customerDetails?.cityName ||
              customerDetails.state ||
              customerDetails.pincode
            }
          >
            <div className="address_sec">
              {customerDetails?.address && (
                <span>
                  <DetailsItem heading="" value={customerDetails.address} />,
                </span>
              )}
              {customerDetails?.cityName && (
                <span>
                  <DetailsItem heading="" value={customerDetails.cityName} />,
                </span>
              )}
              {customerDetails?.state && (
                <span>
                  <DetailsItem heading="" value={customerDetails.state} />,
                </span>
              )}
              {customerDetails?.pincode && (
                <span>
                  <DetailsItem heading="" value={customerDetails.pincode} />.
                </span>
              )}
            </div>
          </CustomerDetailsEmptySection>
          <h3 style={{ fontFamily: 'Segoe-UI-VF', paddingTop: '12px' }}>
            Shipping Address
          </h3>
          <CustomerDetailsEmptySection
            dataKey="shippingAddress"
            data={
              customerDetails?.shippingAddress ||
              customerDetails?.shippingCityName ||
              customerDetails.ShippingState ||
              customerDetails.shippingPincode
            }
          >
            <div className="shippingAddress">
              {customerDetails?.shippingAddress && (
                <span>
                  <DetailsItem
                    heading=""
                    value={customerDetails.shippingAddress}
                  />
                  ,
                </span>
              )}
              {customerDetails?.shippingCityName && (
                <span>
                  <DetailsItem
                    heading=""
                    value={customerDetails.shippingCityName}
                  />
                  ,
                </span>
              )}
              {customerDetails?.ShippingState && (
                <span>
                  <DetailsItem
                    heading=""
                    value={customerDetails.ShippingState}
                  />
                  ,
                </span>
              )}
              {customerDetails?.shippingPincode && (
                <span>
                  <DetailsItem
                    heading=""
                    value={customerDetails.shippingPincode}
                  />
                  .
                </span>
              )}
            </div>
          </CustomerDetailsEmptySection>
        </div>
      ),
      divider: true,
    },
    {
      heading: 'Other Details',
      value: (
        <div>
          <div className="row" style={styles.row}>
            <div className="width" style={styles.width}>
              <DetailsItem
                heading={'GST Number'}
                value={customerDetails?.gstNumber}
              />
            </div>
            <DetailsItem
              heading={'CST Number'}
              value={customerDetails?.cstNumber}
            />
          </div>
          <div className="row" style={styles.row}>
            <div className="width" style={styles.width}>
              <DetailsItem
                heading={'Credit Limit'}
                value={
                  customerDetails?.creditLimit
                    ? getFormattedAmount(customerDetails?.creditLimit, true)
                    : '-'
                }
              />
            </div>
            <CustomerDetailsItem
              heading={'Credit Days'}
              value={customerDetails?.creditLimitPeriod?.toString() || '-'}
              tooltipKey="creditDays"
            />
          </div>
        </div>
      ),
      divider: true,
    },
  ];
  return (
    <div className="customerDetails_Drawer" style={styles.container}>
      <CustomerDetailsSection heading={data[0].heading} value={data[0].value} />
      <section className="segments-routes">
        <h3>Segments/Routes</h3>
        <div className="form-field">
          <FormControl fullWidth>
            <div
              className="form-field"
              style={{
                marginBottom: 16,
                paddingBottom: 16,
                fontFamily: "'Segoe-UI-VF', sans-serif",
                borderBottom: '1px solid #d9d9d9',
              }}
            >
              <div className="head_sec">
                <div className="title_with_tooltip">
                  <span className="title">Segments</span>
                  <CustomerDetailsTooltip tooltipKey="segments" />
                </div>
                <Tooltip title="Add">
                  <CustomSvg
                    svg={SHARED_SVGS.AddCircleComp}
                    colors={{
                      fill: ![2, 3].includes(activeTourStepIndex)
                        ? '#32A7E8'
                        : '#BFBFBF',
                    }}
                    className={`head_sec_icon${
                      isTourActive && [2, 3].includes(activeTourStepIndex)
                        ? '-disabled'
                        : ''
                    }`}
                    onClick={() => {
                      !isTourActive && handleAddSegment();
                    }}
                  />
                </Tooltip>
              </div>
              <CustomerDetailsEmptySection
                dataKey="segments"
                data={customerSegments}
              >
                <div className="segment_list">
                  <div className="segmentlist_data_sec">
                    <ul>
                      {customerSegments
                        .slice(0, visibleSegments)
                        .map((segment, index) => (
                          <li
                            key={index}
                            className="segment_item"
                            title={segment?.name}
                            style={getSegmentStyle(index)}
                          >
                            {segment?.name.length > 15
                              ? `${segment?.name.slice(0, 15)}...`
                              : segment?.name}
                          </li>
                        ))}
                    </ul>
                    {customerSegments.length > visibleSegments && (
                      <div className="more_segment_wrapper">
                        <span className="more_segment">
                          + {customerSegments.length - visibleSegments}
                        </span>
                        <div className="hover_segments">
                          <ul>
                            {customerSegments
                              .slice(visibleSegments)
                              .map((segment, index) => (
                                <li key={index}>{segment?.name}</li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CustomerDetailsEmptySection>
              {openDialog && (
                <div className="popup_dialog">
                  <div className="popup_content">
                    <h3 style={{ fontFamily: 'Segoe-UI-semiBold' }}>
                      Delete Segment
                    </h3>
                    <p>
                      Customer will be removed from this segment. Are you sure
                      you want to proceed?
                    </p>
                    <div className="popup_actions">
                      <button
                        onClick={segementCloseDialog}
                        className="cancel_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDeleteSegment}
                        className="delete_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div
              className="form-field"
              style={{
                marginBottom: 16,
                paddingBottom: 16,
                fontFamily: "'Segoe-UI-VF', sans-serif",
                borderBottom: '1px solid #d9d9d9',
              }}
            >
              <div className="head_sec">
                <div className="title_with_tooltip">
                  <span className="title">Routes</span>
                  <CustomerDetailsTooltip tooltipKey="routes" />
                </div>
                <Tooltip title="Add">
                  <CustomSvg
                    svg={SHARED_SVGS.AddCircleComp}
                    colors={{
                      fill: ![2, 3].includes(activeTourStepIndex)
                        ? '#32A7E8'
                        : '#BFBFBF',
                    }}
                    className={`head_sec_icon${
                      isTourActive && [2, 3].includes(activeTourStepIndex)
                        ? '-disabled'
                        : ''
                    }`}
                    onClick={() => {
                      !isTourActive && handleAddRoutes();
                    }}
                  />
                </Tooltip>
              </div>
              <CustomerDetailsEmptySection
                dataKey="routes"
                data={customerRoutes}
              >
                <div className="segment_list">
                  <div className="segmentlist_data_sec">
                    <ul>
                      {customerRoutes
                        .slice(0, visibleRoutes)
                        .map((route, index) => (
                          <li
                            key={index}
                            className="segment_item"
                            title={route?.name}
                            style={getRouteStyle(index)}
                          >
                            {route?.name.length > 15
                              ? `${route?.name.slice(0, 15)}...`
                              : route?.name}
                          </li>
                        ))}
                    </ul>
                    {customerRoutes.length > visibleRoutes && (
                      <div className="more_segment_wrapper">
                        <span className="more_segment">
                          + {customerRoutes.length - visibleRoutes}
                        </span>
                        <div className="hover_segments">
                          <ul>
                            {customerRoutes
                              .slice(visibleRoutes)
                              .map((route, index) => (
                                <li key={index}>{route?.name}</li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CustomerDetailsEmptySection>
              {openDialogRoute && (
                <div className="popup_dialog">
                  <div className="popup_content">
                    <h3 style={{ fontFamily: 'Segoe-UI-semiBold' }}>
                      Delete Route
                    </h3>
                    <p>
                      Customer will be removed from this route. Are you sure you
                      want to proceed?
                    </p>
                    <div className="popup_actions">
                      <button
                        onClick={routeCloseDialog}
                        className="cancel_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDeleteRoute}
                        className="delete_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div
              className="form-field"
              style={{
                marginBottom: 0,
                fontFamily: "'Segoe-UI-VF', sans-serif",
              }}
            >
              <div className="head_sec">
                <div className="title_with_tooltip">
                  <span className="title">Life Cycle</span>
                  <CustomerDetailsTooltip tooltipKey="LifeCyle" />
                </div>
                {customerLifeCycleGroupsList.length > 0 ? null : (
                  <Tooltip title="Add">
                    <CustomSvg
                      svg={SHARED_SVGS.AddCircleComp}
                      colors={{
                        fill: ![2, 3].includes(activeTourStepIndex)
                          ? '#32A7E8'
                          : '#BFBFBF',
                      }}
                      className={`head_sec_icon${
                        isTourActive && [2, 3].includes(activeTourStepIndex)
                          ? '-disabled'
                          : ''
                      }`}
                      onClick={() => {
                        !isTourActive && handleAddLifecycle();
                      }}
                    />
                  </Tooltip>
                )}
              </div>
              <CustomerDetailsEmptySection
                dataKey="LifeCyle"
                data={customerLifeCycleGroupsList}
              >
                <div className="segment_list">
                  <div className="segmentlist_data_sec">
                    <ul>
                      {customerLifeCycleGroupsList
                        .slice(0, visibleLifeCycle)
                        .map((lifecycle, index) => (
                          <li
                            key={index}
                            className="segment_item"
                            title={lifecycle?.name}
                            style={getRouteStyle(index)}
                          >
                            <span style={{ fontSize: 10 }}>
                              {lifecycle?.emojiId}
                            </span>
                            {lifecycle?.name.length > 15
                              ? `${lifecycle?.name.slice(0, 15)}...`
                              : lifecycle?.name}
                          </li>
                        ))}
                    </ul>
                    {customerLifeCycleGroupsList.length > visibleLifeCycle && (
                      <div className="more_segment_wrapper">
                        <span className="more_segment">
                          +{' '}
                          {customerLifeCycleGroupsList.length -
                            visibleLifeCycle}
                        </span>
                        <div className="hover_segments">
                          <ul>
                            {customerLifeCycleGroupsList
                              .slice(visibleLifeCycle)
                              .map((route, index) => (
                                <li key={index}>{route?.name}</li>
                              ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CustomerDetailsEmptySection>
              {openDialogRoute && (
                <div className="popup_dialog">
                  <div className="popup_content">
                    <h3 style={{ fontFamily: 'Segoe-UI-semiBold' }}>
                      Delete Route
                    </h3>
                    <p>
                      Customer will be removed from this route. Are you sure you
                      want to proceed?
                    </p>
                    <div className="popup_actions">
                      <button
                        onClick={routeCloseDialog}
                        className="cancel_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleDeleteRoute}
                        className="delete_button"
                        style={{ fontFamily: 'Segoe-UI-semiBold' }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </FormControl>
        </div>
      </section>

      <section className="team-member">
        {/* <div className="top_head_sec">
          <div className="title_with_tooltip">
            <span className="title">Team Members</span>
            <CustomerDetailsTooltip tooltipKey="teamMember" />
          </div>
          <Tooltip title="Add">
            <CustomSvg
              className={`head_sec_icon${
                [2, 3].includes(activeTourStepIndex) ? '-disabled' : ''
              }`}
              svg={SHARED_SVGS.AddCircleComp}
              colors={{
                fill:
                  isTourActive && ![2, 3].includes(activeTourStepIndex)
                    ? '#32A7E8'
                    : '#BFBFBF',
              }}
              onClick={() =>
                !isTourActive &&
                assignActionHandler &&
                assignActionHandler({
                  customerId: customerDetails?.inviteId || '',
                  actionType: 'Assign',
                  name: customerDetails.companyName || '',
                  memberList: [],
                })
              }
            />
          </Tooltip>
        </div> */}
        <div className="top_head_sec">
          <div className="title_with_tooltip">
            <span className="title">Team Members</span>
            <CustomerDetailsTooltip tooltipKey="teamMember" />
          </div>
          <Tooltip title="Add">
            <CustomSvg
              className={`head_sec_icon${
                isTourActive && [2, 3].includes(activeTourStepIndex)
                  ? '-disabled'
                  : ''
              }`}
              svg={SHARED_SVGS.AddCircleComp}
              colors={{
                fill: ![2, 3].includes(activeTourStepIndex)
                  ? '#32A7E8'
                  : '#BFBFBF',
              }}
              onClick={() =>
                !isTourActive &&
                assignActionHandler &&
                assignActionHandler({
                  customerId: customerDetails?.inviteId || '',
                  actionType: 'Assign',
                  name: customerDetails.companyName || '',
                  memberList: [],
                })
              }
            />
          </Tooltip>
        </div>

        <FormControl fullWidth>
          <div
            className="form-field"
            style={{
              fontFamily: "'Segoe-UI', sans-serif",
            }}
          >
            <div className="teamMember_list">
              <CustomerDetailsEmptySection
                dataKey="teamMember"
                data={customerTeamMembers}
              >
                <div className="teamMember_data_sec">
                  <ul>
                    {customerTeamMembers
                      .slice(0, visibleTeams)
                      .map(({ name, roles, id, customerId }, index) => (
                        <li key={index} className="teamMember_item">
                          <div className="teamLeft">
                            <div
                              className="avatar"
                              style={{
                                backgroundColor: getAvatarColor(index),
                              }}
                            >
                              {getInitials(name)}
                            </div>
                            <div className="team_info">
                              <div className="title_with_tooltip">
                                <span className="title">{name}</span>
                              </div>
                              <span>{roles?.[0]}</span>
                            </div>
                          </div>
                          <div
                            className="removeIconWrapper"
                            style={{
                              backgroundColor:
                                activeIndex === index
                                  ? '#FCEBE7'
                                  : 'transparent',
                              borderRadius: '2px',
                            }}
                          >
                            <div
                              className="removeIcon"
                              onClick={() => handleOpenPopup(index)}
                              style={{ cursor: 'pointer' }}
                            >
                              <img src={SVGS.DeleteNewIcon} alt="Remove" />
                            </div>

                            {activeIndex === index && (
                              <div className="deletePopup">
                                <h4>Delete Team Member</h4>
                                <p>
                                  Deleting this team member will revoke their
                                  access to this customer.
                                </p>
                                <div className="popupButtons">
                                  <Button
                                    variant="outlined"
                                    className="cancel"
                                    style={{
                                      fontFamily: 'Segoe-UI-semiBold',
                                    }}
                                    onClick={handleClosePopup}
                                  >
                                    Cancel
                                  </Button>
                                  <Button
                                    variant="contained"
                                    className="delete"
                                    style={{
                                      fontFamily: 'Segoe-UI-semiBold',
                                    }}
                                    onClick={() =>
                                      handleConfirmDelete(id, customerId)
                                    }
                                  >
                                    Delete
                                  </Button>
                                </div>
                              </div>
                            )}
                          </div>
                        </li>
                      ))}
                  </ul>
                  <div className="showMore_showLess">
                    {customerTeamMembers.length > 3 && (
                      <Button
                        variant="text"
                        onClick={handleToggleTeams}
                        style={{
                          fontFamily: 'Segoe-UI-semiBold',
                          fontSize: '12px',
                          color: '#32A7E8',
                          textTransform: 'capitalize',
                        }}
                      >
                        {visibleTeams === customerTeamMembers.length
                          ? 'Show Less'
                          : `Show More (${customerTeamMembers.length - 3})`}
                        {visibleTeams === customerTeamMembers.length ? (
                          <ExpandLessIcon />
                        ) : (
                          <ExpandMoreIcon />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </CustomerDetailsEmptySection>
            </div>
          </div>
        </FormControl>
      </section>

      {data.slice(1).map((item) => (
        <CustomerDetailsSection
          heading={item.heading}
          value={item.value}
          tooltipKey={item.tooltip}
        />
      ))}
    </div>
  );
};

const CustomerDetailsItem: React.FC<{
  heading: string;
  value: string;
  tooltipKey: string;
}> = ({ heading, tooltipKey, value }) => {
  return (
    <DetailsItem
      heading={heading}
      value={value}
      tooltip={{
        path: ['details'],
        dataKey: tooltipKey,
        namespace: 'customer',
      }}
    />
  );
};

const CustomerDetailsSection: React.FC<{
  heading: string;
  value?: JSX.Element | JSX.Element[];
  tooltipKey?: string;
}> = ({ heading, tooltipKey, value }) => {
  return (
    <DetailsSection
      heading={heading}
      value={value}
      tooltip={
        tooltipKey
          ? {
              path: ['details'],
              dataKey: tooltipKey,
              namespace: 'customer',
            }
          : undefined
      }
      style={{
        backgroundColor: 'white',
        padding: 16,
        border: '1px solid #d9d9d9',
        borderRadius: '12px',
      }}
    />
  );
};

interface EmptySectionViewProps<T> {
  data: T;
  dataKey: string;
}

export const CustomerDetailsEmptySection = <T,>({
  data,
  children,
  dataKey,
}: PropsWithChildren<EmptySectionViewProps<T>>): React.ReactNode => {
  return (
    <EmptySectionView
      data={data}
      path={['details']}
      namespace="customer"
      title={dataKey}
    >
      {children}
    </EmptySectionView>
  );
};

const styles = EStyleSheet.create({
  container: {
    height: '85vh',
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  margin: { marginVertical: 25 },
  row: {
    flexDirection: 'row',
  },
  width: {
    width: '50%',
  },
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: '2%',
    paddingTop: '1%',
    paddingBottom: '2%',
  },
});
