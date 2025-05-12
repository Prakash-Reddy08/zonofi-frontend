import React, { useEffect, useState } from 'react';
import './checklist-drawer-sidebar.scss';
import {
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  ALL_ROUTES,
  CFA_COMMERCE_APP_ROUTES,
  CustomSvg,
  SHARED_SVGS,
  SpotlightCard,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  dispatch,
  getChecklistSidebarCompletionStatus,
  getUserId,
  updateShowChecklistSidebar,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
// import { styled } from '@mui/material/styles';

interface ChecklistSidebarProps {
  checklistItem?: any;
  cachedChecklistItems?: any[];
  stepStates?: any[];
  getCompletionPercentage: () => number;
}

type Expanded = 'panel1' | 'panel2' | 'panel3' | 'panel4';

const OpenPanelRouteMap: Record<string, Expanded> = {
  [CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST]: 'panel1',
  [CFA_COMMERCE_APP_ROUTES.PRODUCTS_LIST]: 'panel2',
  [ALL_ROUTES.WHATSAPP_ONBOARDING_SCREEN.path]: 'panel3',
  [CFA_COMMERCE_APP_ROUTES.CAMPAIGN_LIST]: 'panel4',
};

export const ChecklistDrawer: React.FC<ChecklistSidebarProps> = ({
  checklistItem,
  cachedChecklistItems,
  getCompletionPercentage,
  stepStates,
}) => {
  const [expanded, setExpanded] = useState<Expanded | null>(() => {
    const openPanel = OpenPanelRouteMap[currentRoute];
    if (openPanel) {
      return openPanel;
    } else {
      return null;
    }
  });

  const [completed, setCompleted] = useState(() => getCompletionPercentage());

  const userID = useAppSelector(getUserId);

  const navigate = useNavigate();

  const handleChange =
    (panel: Expanded) => (event: React.SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : null);
    };

  const location = useLocation();
  const currentRoute = location.pathname;

  const updatedCachedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userID];

  const handleClose = () => {
    dispatch(updateShowChecklistSidebar(false));
  };

  let homeScreenSidebarCompletionStatus = {};

  useEffect(() => {
    console.log('cachedChecklistItems', updatedCachedChecklistItems);
    cachedChecklistItems?.forEach(
      (item) =>
        (homeScreenSidebarCompletionStatus = {
          ...homeScreenSidebarCompletionStatus,
          [item?.name]: item?.isCompleted,
        })
    );
  }, [cachedChecklistItems]);

  useEffect(() => {
    const openPanel = OpenPanelRouteMap[currentRoute];
    console.log('openPanel exists : ', { currentRoute, openPanel });
    if (openPanel) {
      setExpanded(openPanel);
    } else {
      setExpanded(null);
    }
<<<<<<< HEAD
  }, []);
=======
  }, [currentRoute]);
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3

  useEffect(() => {
    setCompleted(getCompletionPercentage());
  }, [cachedChecklistItems]);

  const getChecklistItemCompletionStatus = (item: any) => {
    switch (item) {
      case 'Build Customer List':
        return updatedCachedChecklistItems
          ?.slice(0, 3)
          ?.every((item) => item?.isCompleted);
      case 'Create Your Digital Catalog':
        return updatedCachedChecklistItems
          ?.slice(3, 6)
          ?.every((item) => item?.isCompleted);
      case 'Set Up WABA':
        return updatedCachedChecklistItems
          ?.slice(6, 8)
          ?.every((item) => item?.isCompleted);
      case 'Launch Your Campaign':
        return updatedCachedChecklistItems
          ?.slice(8, 11)
          ?.every((item) => item?.isCompleted);
      default:
        return false;
    }
  };

<<<<<<< HEAD
=======
  const getActiveChecklistItem = (item: any) => {
    const isActive =
      updatedCachedChecklistItems?.find((it) => !it?.isCompleted)?.name ===
      item?.name;
    return isActive;
  };

>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
  console.log(
    'build Customer list completed',
    getChecklistItemCompletionStatus('Build Customer List')
  );

  // useEffect(() => {
  //   if (cachedChecklistItems.slice(0, 3)?.every((item) => item?.isCompleted)) {
  //     setExpanded('panel2');
  //   } else if (
  //     cachedChecklistItems.slice(3, 6)?.every((item) => item?.isCompleted)
  //   ) {
  //     setExpanded('panel3');
  //   } else if (
  //     cachedChecklistItems.slice(6, 8)?.every((item) => item?.isCompleted)
  //   ) {
  //     setExpanded('panel4');
  //   }
  // }, [cachedChecklistItems]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '246px',
        height: '100vh',
        position: 'relative',
        zIndex: 0,
        background: '#E6F0FF',
        border: '1px solid #D9D9D9',
        borderTop: 'none',
        borderLeft: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          top: 0,
          position: 'absolute',
          height: '8px',
          zIndex: 5,
          background:
            'linear-gradient(90deg, #8C3CFF -0.88%, #32A7E8 24.28%, #2ABB7F 49.35%, #0067FF 74.08%, #262626 99.16%)',
        }}
      />
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          padding: '16px',
          top: '8px',
          boxSizing: 'border-box',
          width: '100%',
          borderBottom: '1px solid #D9D9D933',
          background: '#132C45',
          position: 'relative',
        }}
      >
        <div
          className="customer-onboarding-checklist-sidebar-close-button"
          style={{
            display: 'flex',
            cursor: 'pointer',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'absolute',
            top: '4px',
            borderRadius: '4px',
            right: '4px',
            padding: '8px',
            boxSizing: 'border-box',
          }}
          onClick={() => {
            handleClose();
          }}
        >
          <SHARED_SVGS.ChecklistCloseComp width={20} height={20} />
        </div>
        <div
          className="primary-font-regular"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            width: '100%',
            alignItems: 'flex-start',
          }}
        >
          <span
            style={{
              background: '#595959',
              padding: '2px 4px',
              borderRadius: '4px',
              color: 'white',
              fontSize: '10px',
              lineHeight: '14px',
            }}
          >
            Objective
          </span>
          <span
            className="primary-font-semibold"
            style={{
              fontSize: '16px',
              lineHeight: '20px',
              color: 'white',
              fontWeight: 700,
            }}
          >
            Grow revenue by WhatsApp Campaigns!{' '}
            <span role="img" aria-label="rocket-emoji">
              🚀
            </span>
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '4px',
            width: '100%',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          <LinearProgress
            variant="determinate"
            value={completed}
            sx={{
              width: '100%',
              height: '10px',
              zIndex: 5,
              borderRadius: '50px',
              backgroundColor: '#CCEFE0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#2ABB7F',
                borderRadius: '50px',
              },
            }}
          />
          <div
            style={{
              display: 'flex',
              gap: '2px',
              zIndex: 6,
              justifyContent: 'flex-start',
            }}
          >
            <SHARED_SVGS.CheckComp width={16} height={16} />
            <span
              className="primary-font-semibold"
              style={{ fontSize: '12px', lineHeight: '16px', color: 'white' }}
            >
              {completed}% complete
            </span>
          </div>
        </div>
        <SHARED_SVGS.ChecklistDrawerBackground
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            zIndex: 1,
            padding: 0,
          }}
        />
      </div>

      {/* Steps Content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flex: 1,
          overflow: 'auto',
          padding: '12px',
          paddingTop: '16px',
          boxSizing: 'border-box',
          width: '100%',
          background:
            'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
        }}
      >
        <div
          className="primary-font-semibold"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '100%',
          }}
        >
          {/* Step 1 */}
          {expanded !== 'panel1' ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: getChecklistItemCompletionStatus('Build Customer List')
                  ? '2px'
                  : 0,
                background: getChecklistItemCompletionStatus(
                  'Build Customer List'
                )
                  ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
                  : 'transparent',
              }}
            >
              <SpotlightCard
                className={`primary-font-semibold ${
                  getChecklistItemCompletionStatus('Build Customer List')
                    ? 'card-spotlight-completed'
                    : ''
                }`}
                spotlightColor={`rgba(214, 228, 230, 0.6)`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '6px',
                    width: '100%',
                    padding: '0px',
                    boxSizing: 'border-box',
                    transition: 'all 0.3s ease-in-out',
                    background:
                      'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                  }}
                >
                  <Accordion
                    expanded={false}
                    onChange={handleChange('panel1')}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '12px 10px',
                      width: '100%',
                      boxSizing: 'border-box',
                      borderRadius: '6px',
                      margin: 0,
                      opacity: 1,
                      // '&:before': { display: 'none' },
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                      transition: 'all 0.3s ease-in-out',

                      // Make the content inside transition smoothly as well
                      '& .MuiCollapse-root': {
                        transition: 'height 0.3s ease-in-out !important',
                      },

                      // Make the expand icon rotate smoothly
                      '& .MuiAccordionSummary-expandIconWrapper': {
                        transition: 'transform 0.3s ease-in-out !important',
                      },

                      // Ensure background color transitions smoothly
                      '&.Mui-expanded': {
                        transition:
                          'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                      },

                      '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                        {
                          fill: 'white',
                          transition: 'fill 0.3s ease-in-out',
                        },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                      sx={{
                        width: '100%',
                        padding: '0px !important',
                        minHeight: '0px !important',
                        margin: '0px !important',
                        '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                          {
                            padding: '0px !important',
                            margin: '0px !important',
                          },
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-start',
                          width: '100%',
                        }}
                      >
                        {getChecklistItemCompletionStatus(
                          'Build Customer List'
                        ) && (
                          <span
                            className="primary-font-semibold"
                            style={{
                              display: 'flex',
                              padding: '2px 8px',
                              borderRadius: '50px',
                              background:
                                'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                              fontSize: '10px',
                              lineHeight: '14px',
                            }}
                          >
                            STEP 1 - Completed
                          </span>
                        )}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <SHARED_SVGS.BuildCustomerListComp
                            width={22}
                            height={22}
                          />
                          <span
                            className="primary-font-semibold"
                            style={{
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'white',
                            }}
                          >
                            Build Customer List
                          </span>
                        </div>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                      <div
                        className="primary-font-semibold"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          width: '100%',
                          gap: '2px',
                          fontSize: '14px',
                          lineHeight: '20px',
                        }}
                      >
                        {updatedCachedChecklistItems
                          ?.slice(0, 3)
                          ?.map((item) => (
                            <div
                              style={{
                                display: 'flex',
                                gap: '6px',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                                justifyContent: 'flex-start',
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: '20px',
                                  height: '20px',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={
                                    item?.isCompleted
                                      ? SHARED_SVGS.Task_Done
                                      : SHARED_SVGS.PlaceholderComp
                                  }
                                  width={16}
                                  height={16}
                                />
                              </div>
<<<<<<< HEAD
                              <span className="primary-font-regular">
=======
                              <span
                                className={`primary-font-${
                                  item?.isCompleted ||
                                  getActiveChecklistItem(item)
                                    ? 'semibold'
                                    : 'regular'
                                }`}
                                style={{
                                  color: getActiveChecklistItem(item)
                                    ? '#32A7E8'
                                    : '#595959',
                                }}
                              >
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                                {item?.name}
                              </span>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '2px 0px 2px 0px',
                                  boxSizing: 'border-box',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={SHARED_SVGS.RightArrowComp}
                                  width={16}
                                  height={16}
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              </SpotlightCard>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderRadius: '6px',
                padding: '2px',
                transition: 'all 0.3s ease-in-out',
                background:
                  'linear-gradient(140.86deg, #8C3CFF -1.16%, #32A7E8 27.59%, #2ABB7F 50.59%, #0067FF 76.72%, #000000 103.37%)',
                width: 'auto', // Adjust based on your needs
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '6px',
                  width: '100%',
                  padding: '0px',
                  boxSizing: 'border-box',
                  transition: 'all 0.3s ease-in-out',
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={true}
                  onChange={handleChange('panel1')}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 10px',
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '6px',
                    margin: 0,
                    opacity: 1,
                    // '&:before': { display: 'none' },
                    background:
                      'radial-gradient(98.63% 73.25% at 111.08% -21.04%, #E6F0FF 0%, #FFFFFF 100%)',
                    transition: 'all 0.3s ease-in-out',
                    // Make the content inside transition smoothly as well
                    '& .MuiCollapse-root': {
                      transition: 'height 0.3s ease-in-out !important',
                    },

                    // Make the expand icon rotate smoothly
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      transition: 'transform 0.3s ease-in-out !important',
                    },

                    // Ensure background color transitions smoothly
                    '&.Mui-expanded': {
                      transition:
                        'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                    },

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
<<<<<<< HEAD
                        fill: 'black',
=======
                        fill: 'white',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        transition: 'fill 0.3s ease-in-out',
                      },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                    sx={{
                      width: '100%',
                      padding: '0px !important',
                      minHeight: '0px !important',
                      margin: '0px !important',
                      '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                        {
                          padding: '0px !important',
                          margin: '0px !important',
                        },
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        alignItems: 'flex-start',
                        width: '100%',
                      }}
                    >
                      {expanded === 'panel1' && (
                        <span
                          className="primary-font-semibold"
                          style={{
                            display: 'flex',
                            padding: '2px 8px',
                            borderRadius: '50px',
                            background:
                              'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                            fontSize: '10px',
                            lineHeight: '14px',
                          }}
                        >
                          STEP 1
                        </span>
                      )}
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <SHARED_SVGS.BuildCustomerListComp
                          width={22}
                          height={22}
                        />
                        <span
                          className="primary-font-semibold"
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: 'black',
                          }}
                        >
                          Build Customer List
                        </span>
                      </div>
                      {expanded === 'panel1' && (
                        <div
                          style={{
                            background:
                              'linear-gradient(90deg, #D9D9D9 0%, #FFFFFF 100%)',
                            height: '1px',
                            width: '100%',
                          }}
                        />
                      )}
                    </div>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                    <div
                      className="primary-font-semibold"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        gap: '2px',
                        fontSize: '14px',
                        lineHeight: '20px',
                      }}
                    >
                      {updatedCachedChecklistItems?.slice(0, 3)?.map((item) => (
                        <div
                          style={{
                            display: 'flex',
<<<<<<< HEAD
                            gap: '6px',
                            padding: '2px 0px 2px 0px',
                            boxSizing: 'border-box',
                            justifyContent: 'flex-start',
=======
                            padding: '2px 0px 2px 0px',
                            boxSizing: 'border-box',
                            justifyContent: 'space-between',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
<<<<<<< HEAD
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '20px',
                              height: '20px',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={
                                item?.isCompleted
                                  ? SHARED_SVGS.Task_Done
                                  : SHARED_SVGS.PlaceholderComp
                              }
                              width={16}
                              height={16}
                            />
                          </div>
                          <span className="primary-font-regular">
                            {item?.name}
                          </span>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '2px 0px 2px 0px',
                              boxSizing: 'border-box',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={SHARED_SVGS.RightArrowComp}
                              width={16}
                              height={16}
                            />
                          </div>
=======
                              flexDirection: 'row',
                              gap: '6px',
                              alignItems: 'center',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '20px',
                                height: '20px',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={
                                  item?.isCompleted
                                    ? SHARED_SVGS.Task_Done
                                    : SHARED_SVGS.PlaceholderComp
                                }
                                width={16}
                                height={16}
                              />
                            </div>
                            <span
                              className={`primary-font-${
                                item?.isCompleted ||
                                getActiveChecklistItem(item)
                                  ? 'semibold'
                                  : 'regular'
                              }`}
                              style={{
                                color: getActiveChecklistItem(item)
                                  ? '#32A7E8'
                                  : '#595959',
                              }}
                            >
                              {item?.name}
                            </span>
                          </div>
                          {getActiveChecklistItem(item) && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={SHARED_SVGS.RightArrowComp}
                                width={16}
                                height={16}
                              />
                            </div>
                          )}
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        </div>
                      ))}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}
          {/* </div> */}

          {/* Step 2 */}
          {expanded !== 'panel2' ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: getChecklistItemCompletionStatus(
                  'Create Your Digital Catalog'
                )
                  ? '2px'
                  : 0,
                background: getChecklistItemCompletionStatus(
                  'Create Your Digital Catalog'
                )
                  ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
                  : 'transparent',
              }}
            >
              <SpotlightCard
                className={`primary-font-semibold ${
                  getChecklistItemCompletionStatus(
                    'Create Your Digital Catalog'
                  )
                    ? 'card-spotlight-completed'
                    : ''
                }`}
                spotlightColor={`rgba(214, 228, 230, 0.6)`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '6px',
                    width: '100%',
                    padding: getChecklistItemCompletionStatus(
                      'Create Your Digital Catalog'
                    )
                      ? '2px'
                      : '0px',
                    boxSizing: 'border-box',
                    background:
                      'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                  }}
                >
                  <Accordion
                    expanded={false}
                    onChange={handleChange('panel2')}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '12px 10px',
                      width: '100%',
                      boxSizing: 'border-box',
                      borderRadius: '6px',
                      margin: 0,
                      opacity: 1,
                      // '&:before': { display: 'none' },
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                      transition: 'all 0.3s ease-in-out',
                      '& .MuiCollapse-root': {
                        transition: 'height 0.3s ease-in-out !important',
                      },

                      // Make the expand icon rotate smoothly
                      '& .MuiAccordionSummary-expandIconWrapper': {
                        transition: 'transform 0.3s ease-in-out !important',
                      },

                      // Ensure background color transitions smoothly
                      '&.Mui-expanded': {
                        transition:
                          'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                      },

                      '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                        {
                          fill: 'white',
                          transition: 'fill 0.3s ease-in-out',
                        },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                      sx={{
                        width: '100%',
                        padding: '0px !important',
                        margin: '0px !important',
                        minHeight: '0px !important',
                        '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                          {
                            padding: '0px !important',
                            margin: '0px !important',
                          },
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-start',
                          width: '100%',
                        }}
                      >
                        {getChecklistItemCompletionStatus(
                          'Create Your Digital Catalog'
                        ) && (
                          <span
                            className="primary-font-semibold"
                            style={{
                              display: 'flex',
                              padding: '2px 8px',
                              borderRadius: '50px',
                              background:
                                'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                              fontSize: '10px',
                              lineHeight: '14px',
                            }}
                          >
                            STEP 2 - Completed
                          </span>
                        )}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <SHARED_SVGS.ManageCatalogueComp
                            width={22}
                            height={22}
                          />
                          <span
                            className="primary-font-semibold"
                            style={{
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'white',
                            }}
                          >
                            Manage Catalogue
                          </span>
                        </div>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                      <div
                        className="primary-font-semibold"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          width: '100%',
                          gap: '2px',
                          fontSize: '14px',
                          lineHeight: '20px',
                        }}
                      >
                        {updatedCachedChecklistItems
                          ?.slice(3, 6)
                          ?.map((item) => (
                            <div
                              style={{
                                display: 'flex',
                                gap: '6px',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                                justifyContent: 'flex-start',
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: '20px',
                                  height: '20px',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={
                                    item?.isCompleted
                                      ? SHARED_SVGS.Task_Done
                                      : SHARED_SVGS.PlaceholderComp
                                  }
                                  width={16}
                                  height={16}
                                />
                              </div>
<<<<<<< HEAD
                              <span className="primary-font-regular">
=======
                              <span
                                className={`primary-font-${
                                  item?.isCompleted ||
                                  getActiveChecklistItem(item)
                                    ? 'semibold'
                                    : 'regular'
                                }`}
                                style={{
                                  color: getActiveChecklistItem(item)
                                    ? '#32A7E8'
                                    : '#595959',
                                }}
                              >
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                                {item?.name}
                              </span>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '2px 0px 2px 0px',
                                  boxSizing: 'border-box',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={SHARED_SVGS.RightArrowComp}
                                  width={16}
                                  height={16}
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              </SpotlightCard>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderRadius: '6px',
                padding: '2px',
                background:
                  'linear-gradient(140.86deg, #8C3CFF -1.16%, #32A7E8 27.59%, #2ABB7F 50.59%, #0067FF 76.72%, #000000 103.37%)',
                width: 'auto', // Adjust based on your needs
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '6px',
                  width: '100%',
                  padding: '0px',
                  boxSizing: 'border-box',
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={true}
                  onChange={handleChange('panel2')}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 10px',
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '6px',
                    margin: 0,
                    opacity: 1,
                    // '&:before': { display: 'none' },
                    background:
                      'radial-gradient(98.63% 73.25% at 111.08% -21.04%, #E6F0FF 0%, #FFFFFF 100%)',

                    '& .MuiCollapse-root': {
                      transition: 'height 0.3s ease-in-out !important',
                    },

                    // Make the expand icon rotate smoothly
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      transition: 'transform 0.3s ease-in-out !important',
                    },

                    // Ensure background color transitions smoothly
                    '&.Mui-expanded': {
                      transition:
                        'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                    },

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
<<<<<<< HEAD
                        fill: 'black',
=======
                        fill: 'white',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        transition: 'fill 0.3s ease-in-out',
                      },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                    sx={{
                      width: '100%',
                      padding: '0px !important',
                      margin: '0px !important',
                      minHeight: '0px !important',
                      '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                        {
                          padding: '0px !important',
                          margin: '0px !important',
                        },
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        alignItems: 'flex-start',
                        width: '100%',
                      }}
                    >
                      {expanded === 'panel2' && (
                        <span
                          className="primary-font-semibold"
                          style={{
                            display: 'flex',
                            padding: '2px 8px',
                            borderRadius: '50px',
                            background:
                              'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                            fontSize: '10px',
                            lineHeight: '14px',
                          }}
                        >
                          STEP 2
                        </span>
                      )}
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <SHARED_SVGS.ManageCatalogueComp
                          width={22}
                          height={22}
                        />
                        <span
                          className="primary-font-semibold"
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: 'black',
                          }}
                        >
                          Manage Catalogue
                        </span>
                      </div>
                      {expanded === 'panel2' && (
                        <div
                          style={{
                            background:
                              'linear-gradient(90deg, #D9D9D9 0%, #FFFFFF 100%)',
                            height: '1px',
                            width: '100%',
                          }}
                        />
                      )}
                    </div>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                    <div
                      className="primary-font-semibold"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        gap: '2px',
                        fontSize: '14px',
                        lineHeight: '20px',
                      }}
                    >
                      {updatedCachedChecklistItems?.slice(3, 6)?.map((item) => (
                        <div
                          style={{
                            display: 'flex',
                            gap: '6px',
                            padding: '2px 0px 2px 0px',
                            boxSizing: 'border-box',
<<<<<<< HEAD
                            justifyContent: 'flex-start',
=======
                            justifyContent: 'space-between',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
<<<<<<< HEAD
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '20px',
                              height: '20px',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={
                                item?.isCompleted
                                  ? SHARED_SVGS.Task_Done
                                  : SHARED_SVGS.PlaceholderComp
                              }
                              width={16}
                              height={16}
                            />
                          </div>
                          <span className="primary-font-regular">
                            {item?.name}
                          </span>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '2px 0px 2px 0px',
                              boxSizing: 'border-box',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={SHARED_SVGS.RightArrowComp}
                              width={16}
                              height={16}
                            />
                          </div>
=======
                              flexDirection: 'row',
                              gap: '6px',
                              alignItems: 'center',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '20px',
                                height: '20px',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={
                                  item?.isCompleted
                                    ? SHARED_SVGS.Task_Done
                                    : SHARED_SVGS.PlaceholderComp
                                }
                                width={16}
                                height={16}
                              />
                            </div>
                            <span
                              className={`primary-font-${
                                item?.isCompleted ||
                                getActiveChecklistItem(item)
                                  ? 'semibold'
                                  : 'regular'
                              }`}
                              style={{
                                color: getActiveChecklistItem(item)
                                  ? '#32A7E8'
                                  : '#595959',
                              }}
                            >
                              {item?.name}
                            </span>
                          </div>
                          {getActiveChecklistItem(item) && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={SHARED_SVGS.RightArrowComp}
                                width={16}
                                height={16}
                              />
                            </div>
                          )}
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        </div>
                      ))}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {expanded !== 'panel3' ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: getChecklistItemCompletionStatus('Set Up WABA')
                  ? '2px'
                  : 0,
                background: getChecklistItemCompletionStatus('Set Up WABA')
                  ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
                  : 'transparent',
              }}
            >
              <SpotlightCard
                className={`primary-font-semibold ${
                  getChecklistItemCompletionStatus('Set Up WABA')
                    ? 'card-spotlight-completed'
                    : ''
                }`}
                spotlightColor={`rgba(214, 228, 230, 0.6)`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '6px',
                    width: '100%',
                    padding: getChecklistItemCompletionStatus('Set Up WABA')
                      ? '2px'
                      : '0px',
                    boxSizing: 'border-box',
                    background:
                      'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                  }}
                >
                  <Accordion
                    expanded={false}
                    onChange={handleChange('panel3')}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '12px 10px',
                      width: '100%',
                      boxSizing: 'border-box',
                      borderRadius: '6px',
                      margin: 0,
                      opacity: 1,
                      // '&:before': { display: 'none' },
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                      transition: 'all 0.3s ease-in-out',

                      '& .MuiCollapse-root': {
                        transition: 'height 0.3s ease-in-out !important',
                      },

                      // Make the expand icon rotate smoothly
                      '& .MuiAccordionSummary-expandIconWrapper': {
                        transition: 'transform 0.3s ease-in-out !important',
                      },

                      // Ensure background color transitions smoothly
                      '&.Mui-expanded': {
                        transition:
                          'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                      },

                      '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                        {
                          fill: 'white',
                          transition: 'fill 0.3s ease-in-out',
                        },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                      sx={{
                        width: '100%',
                        padding: '0px !important',
                        margin: '0px !important',
                        minHeight: '0px !important',
                        '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                          {
                            padding: '0px !important',
                            margin: '0px !important',
                          },
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-start',
                          width: '100%',
                        }}
                      >
                        {getChecklistItemCompletionStatus('Set Up WABA') && (
                          <span
                            className="primary-font-semibold"
                            style={{
                              display: 'flex',
                              padding: '2px 8px',
                              borderRadius: '50px',
                              background:
                                'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                              fontSize: '10px',
                              lineHeight: '14px',
                            }}
                          >
                            STEP 2
                          </span>
                        )}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <SHARED_SVGS.SetupWABA width={22} height={22} />
                          <span
                            className="primary-font-semibold"
                            style={{
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'white',
                            }}
                          >
                            Setup WABA
                          </span>
                        </div>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                      <div
                        className="primary-font-semibold"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          width: '100%',
                          gap: '2px',
                          fontSize: '14px',
                          lineHeight: '20px',
                        }}
                      >
                        {updatedCachedChecklistItems
                          ?.slice(6, 8)
                          ?.map((item) => (
                            <div
                              style={{
                                display: 'flex',
                                gap: '6px',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                                justifyContent: 'flex-start',
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: '20px',
                                  height: '20px',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={
                                    item?.isCompleted
                                      ? SHARED_SVGS.Task_Done
                                      : SHARED_SVGS.PlaceholderComp
                                  }
                                  width={16}
                                  height={16}
                                />
                              </div>
<<<<<<< HEAD
                              <span className="primary-font-regular">
=======
                              <span
                                className={`primary-font-${
                                  item?.isCompleted ||
                                  getActiveChecklistItem(item)
                                    ? 'semibold'
                                    : 'regular'
                                }`}
                                style={{
                                  color: getActiveChecklistItem(item)
                                    ? '#32A7E8'
                                    : '#595959',
                                }}
                              >
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                                {item?.name}
                              </span>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '2px 0px 2px 0px',
                                  boxSizing: 'border-box',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={SHARED_SVGS.RightArrowComp}
                                  width={16}
                                  height={16}
                                />
                              </div>
                            </div>
                          ))}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              </SpotlightCard>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderRadius: '6px',
                padding: '2px',
                background:
                  'linear-gradient(140.86deg, #8C3CFF -1.16%, #32A7E8 27.59%, #2ABB7F 50.59%, #0067FF 76.72%, #000000 103.37%)',
                width: 'auto', // Adjust based on your needs
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '6px',
                  width: '100%',
                  padding: '0px',
                  boxSizing: 'border-box',
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={expanded === 'panel3'}
                  onChange={handleChange('panel3')}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 10px',
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '6px',
                    margin: 0,
                    opacity: 1,
                    // '&:before': { display: 'none' },
                    background:
                      'radial-gradient(98.63% 73.25% at 111.08% -21.04%, #E6F0FF 0%, #FFFFFF 100%)',
                    '& .MuiCollapse-root': {
                      transition: 'height 0.3s ease-in-out !important',
                    },

                    // Make the expand icon rotate smoothly
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      transition: 'transform 0.3s ease-in-out !important',
                    },

                    // Ensure background color transitions smoothly
                    '&.Mui-expanded': {
                      transition:
                        'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                    },

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
<<<<<<< HEAD
                        fill: 'black',
=======
                        fill: 'white',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        transition: 'fill 0.3s ease-in-out',
                      },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                    sx={{
                      width: '100%',
                      padding: '0px !important',
                      margin: '0px !important',
                      minHeight: '0px !important',
                      '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                        {
                          padding: '0px !important',
                          margin: '0px !important',
                        },
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        alignItems: 'flex-start',
                        width: '100%',
                      }}
                    >
                      {expanded === 'panel3' && (
                        <span
                          className="primary-font-semibold"
                          style={{
                            display: 'flex',
                            padding: '2px 8px',
                            borderRadius: '50px',
                            background:
                              'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                            fontSize: '10px',
                            lineHeight: '14px',
                          }}
                        >
                          STEP 3
                        </span>
                      )}
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <SHARED_SVGS.SetupWABA width={22} height={22} />
                        <span
                          className="primary-font-semibold"
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: 'black',
                          }}
                        >
                          Setup WABA
                        </span>
                      </div>
                      {expanded === 'panel3' && (
                        <div
                          style={{
                            background:
                              'linear-gradient(90deg, #D9D9D9 0%, #FFFFFF 100%)',
                            height: '1px',
                            width: '100%',
                          }}
                        />
                      )}
                    </div>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                    <div
                      className="primary-font-semibold"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        gap: '2px',
                        fontSize: '14px',
                        lineHeight: '20px',
                      }}
                    >
                      {updatedCachedChecklistItems?.slice(6, 8)?.map((item) => (
                        <div
                          style={{
                            display: 'flex',
<<<<<<< HEAD
                            gap: '6px',
                            padding: '2px 0px 2px 0px',
                            boxSizing: 'border-box',
                            justifyContent: 'flex-start',
=======
                            padding: '2px 0px 2px 0px',
                            boxSizing: 'border-box',
                            justifyContent: 'space-between',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
<<<<<<< HEAD
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '20px',
                              height: '20px',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={
                                item?.isCompleted
                                  ? SHARED_SVGS.Task_Done
                                  : SHARED_SVGS.PlaceholderComp
                              }
                              width={16}
                              height={16}
                            />
                          </div>
                          <span className="primary-font-regular">
                            {item?.name}
                          </span>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              padding: '2px 0px 2px 0px',
                              boxSizing: 'border-box',
                            }}
                          >
                            <CustomSvg
                              colors={{ fill: '#32A7E8' }}
                              svg={SHARED_SVGS.RightArrowComp}
                              width={16}
                              height={16}
                            />
                          </div>
=======
                              flexDirection: 'row',
                              gap: '6px',
                              alignItems: 'center',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '20px',
                                height: '20px',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={
                                  item?.isCompleted
                                    ? SHARED_SVGS.Task_Done
                                    : SHARED_SVGS.PlaceholderComp
                                }
                                width={16}
                                height={16}
                              />
                            </div>

                            <span
                              className={`primary-font-${
                                item?.isCompleted ||
                                getActiveChecklistItem(item)
                                  ? 'semibold'
                                  : 'regular'
                              }`}
                              style={{
                                color: getActiveChecklistItem(item)
                                  ? '#32A7E8'
                                  : '#595959',
                              }}
                            >
                              {item?.name}
                            </span>
                          </div>
                          {getActiveChecklistItem(item) && (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={SHARED_SVGS.RightArrowComp}
                                width={16}
                                height={16}
                              />
                            </div>
                          )}
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        </div>
                      ))}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {expanded !== 'panel4' ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: getChecklistItemCompletionStatus(
                  'Launch Your Campaign'
                )
                  ? '2px'
                  : 0,
                background: getChecklistItemCompletionStatus(
                  'Launch Your Campaign'
                )
                  ? 'linear-gradient(140.86deg,#8c3cff -1.16%,#32a7e8 27.59%,#2abb7f 50.59%,#0067ff 76.72%,#000000 103.37%)'
                  : 'transparent',
              }}
            >
              <SpotlightCard
                className={`primary-font-semibold ${
                  getChecklistItemCompletionStatus('Launch Your Campaign')
                    ? 'card-spotlight-completed'
                    : ''
                }`}
                spotlightColor={`rgba(214, 228, 230, 0.6)`}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: '6px',
                    width: '100%',
                    padding: getChecklistItemCompletionStatus(
                      'Launch Your Campaign'
                    )
                      ? '2px'
                      : '0px',
                    boxSizing: 'border-box',
                    background:
                      'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                  }}
                >
                  <Accordion
                    expanded={false}
                    onChange={handleChange('panel4')}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      padding: '12px 10px',
                      width: '100%',
                      boxSizing: 'border-box',
                      borderRadius: '6px',
                      margin: 0,
                      opacity: 1,
                      // '&:before': { display: 'none' },
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                      transition: 'all 0.3s ease-in-out',
                      '& .MuiCollapse-root': {
                        transition: 'height 0.3s ease-in-out !important',
                      },

                      // Make the expand icon rotate smoothly
                      '& .MuiAccordionSummary-expandIconWrapper': {
                        transition: 'transform 0.3s ease-in-out !important',
                      },

                      // Ensure background color transitions smoothly
                      '&.Mui-expanded': {
                        transition:
                          'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                      },

                      '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                        {
                          fill: 'white',
                          transition: 'fill 0.3s ease-in-out',
                        },
                    }}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                      sx={{
                        width: '100%',
                        padding: '0px !important',
                        margin: '0px !important',
                        minHeight: '0px !important',
                        '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                          {
                            padding: '0px !important',
                            margin: '0px !important',
                          },
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          alignItems: 'flex-start',
                          width: '100%',
                        }}
                      >
                        {getChecklistItemCompletionStatus(
                          'Launch Your Campaign'
                        ) && (
                          <span
                            className="primary-font-semibold"
                            style={{
                              display: 'flex',
                              padding: '2px 8px',
                              borderRadius: '50px',
                              background:
                                'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                              fontSize: '10px',
                              lineHeight: '14px',
                            }}
                          >
                            STEP 2
                          </span>
                        )}
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <SHARED_SVGS.PublishCampaignComp
                            width={22}
                            height={22}
                          />
                          <span
                            className="primary-font-semibold"
                            style={{
                              fontSize: '14px',
                              lineHeight: '20px',
                              color: 'white',
                            }}
                          >
                            Publish Campaign
                          </span>
                        </div>
                      </div>
                    </AccordionSummary>
                    <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                      <div
                        className="primary-font-semibold"
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          width: '100%',
                          gap: '2px',
                          fontSize: '14px',
                          lineHeight: '20px',
                        }}
                      >
                        {updatedCachedChecklistItems
                          ?.slice(8, 11)
                          ?.map((item) => (
                            <div
                              style={{
                                display: 'flex',
<<<<<<< HEAD
                                gap: '6px',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                                justifyContent: 'flex-start',
=======
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                                justifyContent: 'space-between',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                              }}
                            >
                              <div
                                style={{
                                  display: 'flex',
<<<<<<< HEAD
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  width: '20px',
                                  height: '20px',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={
                                    item?.isCompleted
                                      ? SHARED_SVGS.Task_Done
                                      : SHARED_SVGS.PlaceholderComp
                                  }
                                  width={16}
                                  height={16}
                                />
                              </div>
                              <span className="primary-font-regular">
                                {item?.name}
                              </span>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  padding: '2px 0px 2px 0px',
                                  boxSizing: 'border-box',
                                }}
                              >
                                <CustomSvg
                                  colors={{ fill: '#32A7E8' }}
                                  svg={SHARED_SVGS.RightArrowComp}
                                  width={16}
                                  height={16}
                                />
                              </div>
=======
                                  flexDirection: 'row',
                                  gap: '6px',
                                  alignItems: 'center',
                                }}
                              >
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: '20px',
                                    height: '20px',
                                  }}
                                >
                                  <CustomSvg
                                    colors={{ fill: '#32A7E8' }}
                                    svg={
                                      item?.isCompleted
                                        ? SHARED_SVGS.Task_Done
                                        : SHARED_SVGS.PlaceholderComp
                                    }
                                    width={16}
                                    height={16}
                                  />
                                </div>
                                <span
                                  className={`primary-font-${
                                    item?.isCompleted ||
                                    getActiveChecklistItem(item)
                                      ? 'semibold'
                                      : 'regular'
                                  }`}
                                  style={{
                                    color: getActiveChecklistItem(item)
                                      ? '#32A7E8'
                                      : '#595959',
                                  }}
                                >
                                  {item?.name}
                                </span>
                              </div>
                              {getActiveChecklistItem(item) && (
                                <div
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '2px 0px 2px 0px',
                                    boxSizing: 'border-box',
                                  }}
                                >
                                  <CustomSvg
                                    colors={{ fill: '#32A7E8' }}
                                    svg={SHARED_SVGS.RightArrowComp}
                                    width={16}
                                    height={16}
                                  />
                                </div>
                              )}
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                            </div>
                          ))}
                      </div>
                    </AccordionDetails>
                  </Accordion>
                </div>
              </SpotlightCard>
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                borderRadius: '6px',
                padding: '2px',
                background:
                  'linear-gradient(140.86deg, #8C3CFF -1.16%, #32A7E8 27.59%, #2ABB7F 50.59%, #0067FF 76.72%, #000000 103.37%)',
                width: 'auto', // Adjust based on your needs
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '6px',
                  width: '100%',
                  padding: '0px',
                  boxSizing: 'border-box',
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={true}
                  onChange={handleChange('panel4')}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '12px 10px',
                    width: '100%',
                    boxSizing: 'border-box',
                    borderRadius: '6px',
                    margin: 0,
                    opacity: 1,
                    // '&:before': { display: 'none' },
                    background:
                      'radial-gradient(98.63% 73.25% at 111.08% -21.04%, #E6F0FF 0%, #FFFFFF 100%)',

                    '& .MuiCollapse-root': {
                      transition: 'height 0.3s ease-in-out !important',
                    },

                    // Make the expand icon rotate smoothly
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      transition: 'transform 0.3s ease-in-out !important',
                    },

                    // Ensure background color transitions smoothly
                    '&.Mui-expanded': {
                      transition:
                        'background 0.3s ease-in-out, opacity 0.3s ease-in-out',
                    },

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
<<<<<<< HEAD
                        fill: 'black',
=======
                        fill: 'white',
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                        transition: 'fill 0.3s ease-in-out',
                      },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMoreIcon sx={{ color: '#595959' }} />}
                    sx={{
                      width: '100%',
                      padding: '0px !important',
                      margin: '0px !important',
                      minHeight: '0px !important',
                      '&.MuiAccordionSummary-root .MuiAccordionSummary-content':
                        {
                          padding: '0px !important',
                          margin: '0px !important',
                        },
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        alignItems: 'flex-start',
                        width: '100%',
                      }}
                    >
                      {expanded === 'panel4' && (
                        <span
                          className="primary-font-semibold"
                          style={{
                            display: 'flex',
                            padding: '2px 8px',
                            borderRadius: '50px',
                            background:
                              'linear-gradient(278.38deg, rgba(243, 243, 243, 0.7) 29.39%, #D6D6D6 98.57%)',
                            fontSize: '10px',
                            lineHeight: '14px',
                          }}
                        >
                          STEP 4
                        </span>
                      )}
                      <div style={{ display: 'flex', gap: '4px' }}>
                        <SHARED_SVGS.PublishCampaignComp
                          width={22}
                          height={22}
                        />
                        <span
                          className="primary-font-semibold"
                          style={{
                            fontSize: '14px',
                            lineHeight: '20px',
                            color: 'black',
                          }}
                        >
                          Publish Campaign
                        </span>
                      </div>
                      {expanded === 'panel4' && (
                        <div
                          style={{
                            background:
                              'linear-gradient(90deg, #D9D9D9 0%, #FFFFFF 100%)',
                            height: '1px',
                            width: '100%',
                          }}
                        />
                      )}
                    </div>
                  </AccordionSummary>
                  <AccordionDetails sx={{ padding: 0, margin: 0 }}>
                    <div
                      className="primary-font-semibold"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        width: '100%',
                        gap: '2px',
                        fontSize: '14px',
                        lineHeight: '20px',
                      }}
                    >
                      {updatedCachedChecklistItems
                        ?.slice(8, 11)
                        ?.map((item) => (
                          <div
                            style={{
                              display: 'flex',
                              gap: '6px',
                              padding: '2px 0px 2px 0px',
                              boxSizing: 'border-box',
                              justifyContent: 'flex-start',
                            }}
                          >
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '20px',
                                height: '20px',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={
                                  item?.isCompleted
                                    ? SHARED_SVGS.Task_Done
                                    : SHARED_SVGS.PlaceholderComp
                                }
                                width={16}
                                height={16}
                              />
                            </div>
<<<<<<< HEAD
                            <span className="primary-font-regular">
=======
                            <span
                              className={`primary-font-${
                                item?.isCompleted ||
                                getActiveChecklistItem(item)
                                  ? 'semibold'
                                  : 'regular'
                              }`}
                              style={{
                                color: getActiveChecklistItem(item)
                                  ? '#32A7E8'
                                  : '#595959',
                              }}
                            >
>>>>>>> ef3a1105f4e57aef8915cfbb5e7c83f82127f9d3
                              {item?.name}
                            </span>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                padding: '2px 0px 2px 0px',
                                boxSizing: 'border-box',
                              }}
                            >
                              <CustomSvg
                                colors={{ fill: '#32A7E8' }}
                                svg={SHARED_SVGS.RightArrowComp}
                                width={16}
                                height={16}
                              />
                            </div>
                          </div>
                        ))}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}
        </div>
        {/* Footer */}
        <ZoButton
          className="primary-font-semibold go-to-home-button"
          onClick={() => {
            navigate(ALL_ROUTES.HOME_PAGE.path);
          }}
          isLoading={false}
          disabled={false}
          startIcon={<SHARED_SVGS.HomeComp width={20} height={20} />}
          label={'Go to Home'}
          size="small"
        />
        {/* <GradientButton
          variant="contained"
          disableElevation
          className="primary-font-semibold"
          startIcon={<Z_SVGS.Home width={20} height={20} />}
          sx={{ position: 'relative', zIndex: 3 }}
        >
          Go to Home sx
        </GradientButton> */}
      </div>
    </div>
  );
};

// const GradientButton = styled(Button)(({ theme }) => ({
//   display: 'flex',
//   gap: '8px',
//   color: '#ffffff !important', // Force white text
//   borderRadius: '4px',
//   fontSize: '14px',
//   lineHeight: '20px',
//   padding: '12px 16px',
//   position: 'relative',
//   overflow: 'hidden',
//   textTransform: 'none',
//   background: '#32a7e8', // Fallback color
//   '&::before': {
//     content: '""',
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     background: 'linear-gradient(93.07deg, #32a7e8 6.97%, #8c3cff 113.11%)',
//     opacity: 1,
//     transition: 'opacity 0.5s ease-in-out',
//     zIndex: 0, // Behind content
//   },
//   '&:hover::before': {
//     opacity: 0,
//   },
//   // Target content wrapper
//   '& .MuiButton-startIcon': {
//     position: 'relative',
//     zIndex: 1,
//   },
// }));
