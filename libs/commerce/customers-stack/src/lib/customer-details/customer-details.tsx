/* eslint-disable-next-line */
import { View, ScrollView } from 'react-native';
import React from 'react';
import { useState, useEffect } from 'react';
import { colors, DetailsItem, PriceLists, SHARED_SVGS } from '@zonofi/shared';
import {
  AssignedTeamMemberAction,
  CustomerDetailsData,
  customerDetailTeamMemberResponse,
  CustomerRoute,
  CustomerSegment,
  getWorkspaceId,
  useAppSelector,
  useDeleteTeamMemberOrCustomerMutation,
} from '@zonofi/seller-rtk-store';
import { DetailsSection } from '@zonofi/commerce-common';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
import { FormControl, Button } from '@mui/material';
import './customer-details.scss';
import { border, borderRadius, display } from '@mui/system';
import { SVGS } from '@zonofi/commerce-design-system';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import CloseIcon from '@mui/icons-material/Close';
import { ZoTooltip } from '@zonofi/zo-components';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { CustomerSegmentDrawer } from '@zonofi/seller-design-system';

const getInitials = (name = '') => {
  if (!name) return ''; // Handle undefined names safely
  const words = name.trim().split(' ');
  return words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toUpperCase() // First letters of both words
    : name.substring(0, 2).toUpperCase(); // First two letters for single word
};

const getAvatarColor = (index) => {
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
  setOpenDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  assignActionHandler?: (assignedTeamMember: AssignedTeamMemberAction) => void;
  handleGetCustomerDetails: () => void;
}

export const CustomerDetails: React.FC<CustomerDetailsProps> = ({
  customerDetails,
  enableIcon,
  setSegmentDrawerType,
  setTab,
  closeDrawer,
  setIsCustomerDetailsDrawerOpen,
  assignActionHandler,
  setOpenDrawer,
  handleGetCustomerDetails,
}) => {
  // Sample teams member data
  const [teams, setTeams] = useState([
    { name: 'Kaylee Murphy', mobile: '77192922172', role: 'Admin' },
    { name: 'Brandon Hill', mobile: '7893541511', role: 'Sales' },
    { name: 'Alexander Harris', mobile: '9876543210', role: 'Tech' },
    { name: 'Addi', mobile: '9856231470', role: 'Support' },
    { name: 'Sales Demo', mobile: '7788996655', role: 'Demo' },
    { name: 'Sales Operator', mobile: '8899775544', role: 'Operator' },
  ]);

  const [visibleTeams, setVisibleTeams] = useState(3);
  const [teamMembers, setTeamMembers] = useState(teams);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [deleteTeamMeberReq] = useDeleteTeamMemberOrCustomerMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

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

  const handleConfirmDelete = (id: string, customerId: string) => {
    deleteTeamMeberReq({
      customerIds: [customerId],
      teamMemberIds: [id],
      workspaceId: workspaceId,
    });
    setActiveIndex(null);
    handleGetCustomerDetails();
  };

  // Segement
  const [segments, setSegments] = useState<string[]>([
    'Frequent Orders',
    'Monthly 5th day Segment',
    'Monthly 6th day Segment',
    'TestOne',
    'Testing',
    'New Segment',
  ]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedSegmentIndex, setSelectedSegmentIndex] = useState(null);

  const segementOpenPopup = (index) => {
    setSelectedSegmentIndex(index);
    setOpenDialog(true);
  };

  const segementCloseDialog = () => {
    setOpenDialog(false);
    setSelectedSegmentIndex(null);
  };

  // Conditional styles for selected segment
  const getSegmentStyle = (index) => ({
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
  const [routes, setRoutes] = useState<string[]>([
    'Frequent Orders',
    'Monthly 5th day Routes',
    'Monthly 6th day Routes',
    'TestOne',
    'Testing',
    'New Routes',
  ]);

  const [customerRoutes, setCustomerRoutes] = useState<CustomerRoute[]>([]);
  const [customerSegments, setCustomerSegments] = useState<CustomerSegment[]>(
    []
  );
  const [customerTeamMembers, setCustomerTeamMembers] = useState<
    customerDetailTeamMemberResponse[]
  >([]);

  const [openDialogRoute, setOpenDialogRoute] = useState(false);
  const [selectedRouteIndex, setSelectedRouteIndex] = useState(null);

  const routeOpenPopup = (index) => {
    setSelectedRouteIndex(index);
    setOpenDialogRoute(true);
  };

  const routeCloseDialog = () => {
    setOpenDialogRoute(false);
    setSelectedRouteIndex(null);
  };

  // Conditional styles for selected segment
  const getRouteStyle = (index) => ({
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
    setOpenDrawer?.(false);
    setTab?.(1);
  };

  const handleAddRoutes = () => {
    setSegmentDrawerType?.('assign');
    setIsCustomerDetailsDrawerOpen?.(false);
    setOpenDrawer?.(false);
    setTab?.(0);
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
            {/* <DetailsItem
              heading={'Phone Number'}
              value={`+91 ${customerDetails?.phoneNumber?.substring(3)}`}
            /> */}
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
              // value={
              //   `+91 ${customerDetails?.phoneNumber2?.substring(3)}`}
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
          {/* <div className='row' style={styles.row}>
            <DetailsItem
              heading={'Email Id'}
              // value={customerDetails?.emailId}
              value={
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>{customerDetails?.emailId}</span>
                  <ContentCopyIcon
                    onClick={() => copyToClipboard(customerDetails?.emailId || '')}
                    style={{ cursor: 'pointer', fontSize: '16px', color: '#589981' }}
                  />
                </div>
              }
            />
          </div> */}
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
            <DetailsItem heading={'Source'} value={'-'} />
          </div>
        </div>
      ),
      divider: true,
    },
    {
      heading: 'Price List',
      value: (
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
      ),
      divider: true,
    },
    {
      heading: 'Address',
      value: (
        // <div>
        //   <DetailsItem heading={'Address'} value={customerDetails?.address} />
        //   <div className="row" style={styles.row}>
        //     <div style={styles.width}>
        //       <DetailsItem
        //         heading={'Pincode'}
        //         value={customerDetails?.pincode}
        //       />
        //     </div>
        //     <DetailsItem heading={'City'} value={customerDetails?.cityName} />
        //   </div>
        //   <div className="row" style={styles.row}>
        //     <div className="width" style={styles.width}>
        //       <DetailsItem heading={'State'} value={customerDetails?.state} />
        //     </div>
        //     <DetailsItem
        //       heading={'Telephone Number'}
        //       value={`+91 ${customerDetails?.telephone?.substring(3)}`}
        //     />
        //   </div>
        // </div>
        // <div className="otherDetails_address">
        //   <div className="address_sec">
        //     <span>
        //       <DetailsItem heading="" value={customerDetails?.address} />,
        //     </span>
        //     <span>
        //       <DetailsItem heading="" value={customerDetails?.cityName} />,
        //     </span>
        //     <span>
        //       <DetailsItem heading="" value={customerDetails?.state} />,
        //     </span>
        //     <span>
        //       <DetailsItem heading="" value={customerDetails?.pincode} />.
        //     </span>
        //     <div>
        //       <DetailsItem
        //         heading=""
        //         value={`+91 ${customerDetails?.telephone?.substring(3)}`}
        //       />
        //     </div>
        //   </div>
        //   <div className="addressSame">
        //     <img src={SHARED_SVGS.InfoIconBlack} alt="" />
        //     <span style={{ fontFamily: "'Segoe-UI', sans-serif" }}>
        //       Shipping address is same as physical address
        //     </span>
        <div className="otherDetails_address" style={{ paddingTop: '8px' }}>
          <h3 style={{ fontFamily: 'Segoe-UI' }}>Physical Address</h3>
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
            {!customerDetails?.address &&
              !customerDetails?.cityName &&
              !customerDetails.state &&
              !customerDetails.pincode && (
                <span className="no-data-text primary-font-regular">
                  No physical address added. Enter address for billing and
                  regulatory purposes.
                </span>
              )}
          </div>
          {/* <div className='addressSame'>
            <img src={SHARED_SVGS.InfoIconBlack} alt="" />
            <span style={{ fontFamily: "'Segoe-UI', sans-serif", }}>Shipping address is same as physical address</span>
          </div> */}
          <h3 style={{ fontFamily: 'Segoe-UI-VF', paddingTop: '12px' }}>
            Shipping Address
          </h3>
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
                <DetailsItem heading="" value={customerDetails.ShippingState} />
                ,
              </span>
            )}
            {customerDetails?.shippingPincode && (
              <span>
                <DetailsItem
                  heading=""
                  value={customerDetails.shippingPincode as string | number}
                />
                .
              </span>
            )}
            {!customerDetails?.shippingAddress &&
              !customerDetails?.shippingCityName &&
              !customerDetails.ShippingState &&
              !customerDetails.shippingPincode && (
                <span className="no-data-text primary-font-regular">
                  No shipping address defined. Required for delivery and
                  fulfillment.
                </span>
              )}
          </div>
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
                heading={'DL Number'}
                value={customerDetails?.dlNumber}
              />
            </div>
            <DetailsItem
              heading={'DL Expiry Date'}
              value={
                customerDetails?.dlExpiryDate
                  ? moment(customerDetails?.dlExpiryDate).format('Do MMM, YYYY')
                  : '-'
              }
            />
          </div>
          <div className="row" style={styles.row}>
            <div className="width" style={styles.width}>
              <DetailsItem heading={'Group'} value={customerDetails?.group} />
            </div>
            <DetailsItem
              heading={'Credit Days'}
              value={customerDetails?.creditLimitPeriod || '-'}
            />
          </div>
          <div style={styles.row}>
            <DetailsItem
              heading={'Language'}
              value={customerDetails?.language}
            />
          </div>
        </div>
      ),
      divider: true,
    },
  ];
  return (
    <>
      <div className="customerDetails_Drawer" style={styles.container}>
        {/* {data.map((item) => (
          <DetailsSection
            heading={item.heading}
            value={item.value}
            divider={item.divider}
          />
        ))} */}
        <DetailsSection
          heading={data[0].heading}
          value={data[0].value}
          // divider={data[0].divider}
          style={{
            backgroundColor: 'white',
            border: '1px solid #d9d9d9',
            borderRadius: '12px',
          }}
        />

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
                  <span
                    className="title"
                    style={{
                      fontSize: '14px',
                      display: 'block',
                    }}
                  >
                    Segments
                  </span>
                  <Tooltip title="Add">
                    <img
                      src={SHARED_SVGS.AddCircle}
                      alt=""
                      className="head_sec_icon"
                      onClick={handleAddSegment}
                    />
                  </Tooltip>
                </div>
                <div className="segment_list">
                  <div className="segmentlist_data_sec">
                    {customerSegments.length > 0 ? (
                      <>
                        <ul>
                          {customerSegments
                            .slice(0, visibleSegments)
                            .map((segment, index) => (
                              <li
                                key={index}
                                className="segment_item"
                                title={segment?.channelName}
                                style={getSegmentStyle(index)}
                              >
                                {segment?.channelName.length > 15
                                  ? `${segment?.channelName.slice(0, 15)}...`
                                  : segment?.channelName}
                                {/* <div
                                  className="closeIcon"
                                  onClick={() => segementOpenPopup(index)}
                                  style={{ cursor: 'pointer' }}
                                > */}
                                {/* <CloseIcon
                                    style={{ width: 16, height: 16 }}
                                  /> */}
                                {/* <img
                                    src={SHARED_SVGS.CloseIconNew}
                                    width={14}
                                    height={14}
                                  />
                                </div> */}
                              </li>
                            ))}
                        </ul>
                        {/* <ul>
                          {segments.slice(0, visibleSegments).map((segment, index) => (
                            <li key={index} className="segment_item" style={getSegmentStyle(index)}>
                              <ZoTooltip title={segment} arrowDirection="top" theme="light">
                                <div style={{ display: "inline-block" }}>
                                  {segment.length > 15 ? `${segment.slice(0, 15)}...` : segment}
                                </div>
                              </ZoTooltip>
                              <div
                                className="closeIcon"
                                onClick={() => segementOpenPopup(index)}
                                style={{ cursor: "pointer", marginLeft: "5px" }}
                              >
                                <CloseIcon style={{ width: 16, height: 16 }} />
                              </div>
                            </li>
                          ))}
                        </ul> */}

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
                                    <li key={index}>
                                      {segment?.channelName}
                                      {/* <div
                                        className="closeIcon"
                                        onClick={() =>
                                          segementOpenPopup(
                                            index + visibleSegments
                                          )
                                        }
                                        style={{ cursor: 'pointer' }}
                                      >
                                        <CloseIcon
                                          style={{ width: 16, height: 16 }}
                                        />
                                      </div> */}
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="no-data-text primary-font-regular">
                        No segments assigned. Click + to add segments for
                        targeting and categorization.
                      </span>
                    )}
                  </div>
                </div>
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
                  marginBottom: 0,
                  fontFamily: "'Segoe-UI-VF', sans-serif",
                }}
              >
                <div className="head_sec">
                  <span
                    className="title"
                    style={{
                      fontSize: '14px',
                      display: 'block',
                    }}
                  >
                    Routes
                  </span>
                  <Tooltip title="Add">
                    <img
                      src={SHARED_SVGS.AddCircle}
                      alt=""
                      className="head_sec_icon"
                      onClick={handleAddRoutes}
                    />
                  </Tooltip>
                </div>
                <div className="segment_list">
                  <div className="segmentlist_data_sec">
                    {customerRoutes.length > 0 ? (
                      <>
                        <ul>
                          {customerRoutes
                            .slice(0, visibleRoutes)
                            .map((route, index) => (
                              <li
                                key={index}
                                className="segment_item"
                                title={route?.channelName}
                                style={getRouteStyle(index)}
                              >
                                {route?.channelName.length > 15
                                  ? `${route?.channelName.slice(0, 15)}...`
                                  : route?.channelName}
                                {/* <div
                                  className="closeIcon"
                                  onClick={() => routeOpenPopup(index)}
                                  style={{ cursor: 'pointer' }}
                                >
                                  <img
                                    src={SHARED_SVGS.CloseIconNew}
                                    width={14}
                                    height={14}
                                  />
                                </div> */}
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
                                    <li key={index}>
                                      {route?.channelName}
                                      {/* <div
                                        className="closeIcon"
                                        onClick={() =>
                                          routeOpenPopup(index + visibleRoutes)
                                        }
                                        style={{ cursor: 'pointer' }}
                                      >
                                        <CloseIcon
                                          style={{ width: 16, height: 16 }}
                                        />
                                      </div> */}
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <span className="no-data-text primary-font-regular">
                        No routes defined. Click + to add delivery or service
                        routes for this customer.
                      </span>
                    )}
                  </div>
                </div>
                {openDialogRoute && (
                  <div className="popup_dialog">
                    <div className="popup_content">
                      <h3 style={{ fontFamily: 'Segoe-UI-semiBold' }}>
                        Delete Route
                      </h3>
                      <p>
                        Customer will be removed from this route. Are you sure
                        you want to proceed?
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
          <div className="top_head_sec">
            <h3>Team Member</h3>
            <span
              className="add_teamMember"
              onClick={() =>
                assignActionHandler &&
                assignActionHandler({
                  customerId: customerDetails?.inviteId || '',
                  actionType: 'Assign',
                  name: customerDetails.companyName || '',
                  memberList: [],
                })
              }
            >
              <span className="icon">+</span> <span className="text">Add</span>
            </span>
          </div>
          <FormControl fullWidth>
            <div
              className="form-field"
              style={{
                fontFamily: "'Segoe-UI', sans-serif",
              }}
            >
              <div className="teamMember_list">
                {customerTeamMembers.length > 0 ? (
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
                                <span className="title">{name}</span>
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
                ) : (
                  <span className="no-data-text team-member-empty-text primary-font-regular">
                    No team member assigned. Click + to assign someone to manage
                    this customer's orders, payments, and issues.
                  </span>
                )}
              </div>
            </div>
          </FormControl>
        </section>

        {data.slice(1).map((item) => (
          <DetailsSection
            heading={item.heading}
            value={item.value}
            // divider={item.divider}
            style={{
              backgroundColor: 'white',
              padding: 16,
              border: '1px solid #d9d9d9',
              borderRadius: '12px',
            }}
          />
        ))}
      </div>
      {/* {!enableIcon && (
        <View style={styles.button}>
          <Button
            variant={'gradient'}
            text={'Add to Cart'}
            onPress={() => {}}
            gradientColors={Object.values(theme.gradientButton)}
            textStyle={[
              styles.buttonText,
              { fontFamily: theme.fontConfig.semiBold.fontFamily },
            ]}
          />
        </View>
      )} */}
    </>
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
export default CustomerDetails;
