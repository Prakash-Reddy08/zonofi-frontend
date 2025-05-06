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
  CustomSvg,
  SHARED_SVGS,
  SpotlightCard,
} from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { dispatch, updateShowChecklistSidebar } from '@zonofi/seller-rtk-store';
// import { styled } from '@mui/material/styles';

interface ChecklistSidebarProps {
  checklistItem?: any;
  cachedChecklistItems?: any[];
  stepStates?: any[];
}

export const ChecklistDrawer: React.FC<ChecklistSidebarProps> = ({
  checklistItem,
  cachedChecklistItems,
  stepStates,
}) => {
  const [expanded, setExpanded] = useState('panel1');

  const navigate = useNavigate();

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleClose = () => {
    dispatch(updateShowChecklistSidebar(false));
  };

  let homeScreenSidebarCompletionStatus = {};

  useEffect(() => {
    cachedChecklistItems?.forEach(
      (item) =>
        (homeScreenSidebarCompletionStatus = {
          ...homeScreenSidebarCompletionStatus,
          [item?.name]: item?.isCompleted,
        })
    );
  }, [cachedChecklistItems]);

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
            value={42}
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
              42% complete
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
          {/* <div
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
              ...(expanded !== 'panel1' && {
                padding: '1px',
                background:
                  'linear-gradient(110.02deg, rgba(255, 255, 255, 0.12) -0.08%, rgba(255, 255, 255, 0.3) 99.92%)',
              }),
            }}
          > */}
          {expanded !== 'panel1' ? (
            <SpotlightCard
              className="primary-font-semibold card-spotlight-layout"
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
                  expanded={expanded === 'panel1'}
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
                    ...(expanded !== 'panel1' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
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
                        fill: expanded !== 'panel1' ? 'white' : 'black',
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
                            color: expanded !== 'panel1' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(0, 3)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                      {/* <div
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
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-semibold">
                          Review Customer List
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
                      <div
                        style={{
                          display: 'flex',
                          gap: '6px',
                          padding: '2px 0px 2px 0px',
                          boxSizing: 'border-box',
                          justifyContent: 'flex-start',
                          color: '#595959',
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          View & Edit Customer
                        </span>
                      </div>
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          Add Customer
                        </span>
                      </div> */}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </SpotlightCard>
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
                ...(expanded !== 'panel1' && {
                  padding: '1px',
                  background:
                    'linear-gradient(110.02deg, rgba(255, 255, 255, 0.12) -0.08%, rgba(255, 255, 255, 0.3) 99.92%)',
                }),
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
                  expanded={expanded === 'panel1'}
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
                    ...(expanded !== 'panel1' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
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
                        fill: expanded !== 'panel1' ? 'white' : 'black',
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
                            color: expanded !== 'panel1' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(0, 3)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                      {/* <div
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
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-semibold">
                          Review Customer List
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
                      <div
                        style={{
                          display: 'flex',
                          gap: '6px',
                          padding: '2px 0px 2px 0px',
                          boxSizing: 'border-box',
                          justifyContent: 'flex-start',
                          color: '#595959',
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          View & Edit Customer
                        </span>
                      </div>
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          Add Customer
                        </span>
                      </div> */}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}
          {/* </div> */}

          {/* Step 2 */}
          {expanded !== 'panel2' ? (
            <SpotlightCard
              className="primary-font-semibold card-spotlight-layout"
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
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={expanded === 'panel2'}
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
                    ...(expanded !== 'panel2' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel2' ? 'white' : 'black',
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
                            color: expanded !== 'panel2' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(3, 6)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                      {/* <div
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
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-semibold">
                          Review Product List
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
                      <div
                        style={{
                          display: 'flex',
                          gap: '6px',
                          padding: '2px 0px 2px 0px',
                          boxSizing: 'border-box',
                          justifyContent: 'flex-start',
                          color: '#595959',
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          View & Edit Products
                        </span>
                      </div>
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          Add Product
                        </span>
                      </div> */}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </SpotlightCard>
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
                ...(expanded !== 'panel2' && {
                  padding: '1px',
                  background:
                    'linear-gradient(110.02deg, rgba(255, 255, 255, 0.12) -0.08%, rgba(255, 255, 255, 0.3) 99.92%)',
                }),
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
                  expanded={expanded === 'panel2'}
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
                    ...(expanded !== 'panel2' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),

                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel2' ? 'white' : 'black',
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
                            color: expanded !== 'panel2' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(3, 6)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                      {/* <div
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
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-semibold">
                          Review Product List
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
                      <div
                        style={{
                          display: 'flex',
                          gap: '6px',
                          padding: '2px 0px 2px 0px',
                          boxSizing: 'border-box',
                          justifyContent: 'flex-start',
                          color: '#595959',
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          View & Edit Products
                        </span>
                      </div>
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
                            colors={{ fill: '#595959' }}
                            svg={SHARED_SVGS.PlaceholderComp}
                            width={16}
                            height={16}
                          />
                        </div>
                        <span className="primary-font-regular">
                          Add Product
                        </span>
                      </div> */}
                    </div>
                  </AccordionDetails>
                </Accordion>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {expanded !== 'panel3' ? (
            <SpotlightCard
              className="primary-font-semibold card-spotlight-layout"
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
                    ...(expanded !== 'panel3' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel3' ? 'white' : 'black',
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
                            color: expanded !== 'panel3' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(6, 8)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                ...(expanded !== 'panel3' && {
                  padding: '1px',
                  background:
                    'linear-gradient(110.02deg, rgba(255, 255, 255, 0.12) -0.08%, rgba(255, 255, 255, 0.3) 99.92%)',
                }),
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
                    ...(expanded !== 'panel3' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel3' ? 'white' : 'black',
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
                            color: expanded !== 'panel3' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(6, 8)?.map((item) => (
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
                          <span className="primary-font-semibold">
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

          {/* Step 4 */}
          {expanded !== 'panel4' ? (
            <SpotlightCard
              className="primary-font-semibold card-spotlight-layout"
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
                  background:
                    'linear-gradient(180deg, #132C45 25.96%, #002E73 120.01%)',
                }}
              >
                <Accordion
                  expanded={expanded === 'panel4'}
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
                    ...(expanded !== 'panel4' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel4' ? 'white' : 'black',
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
                            color: expanded !== 'panel4' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(8, 11)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
                ...(expanded !== 'panel4' && {
                  padding: '1px',
                  background:
                    'linear-gradient(110.02deg, rgba(255, 255, 255, 0.12) -0.08%, rgba(255, 255, 255, 0.3) 99.92%)',
                }),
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
                  expanded={expanded === 'panel4'}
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
                    ...(expanded !== 'panel4' && {
                      backdropFilter: 'blur(4px)',
                      ZIndex: 10,
                      background:
                        'radial-gradient(100% 63.19% at 100% 113.19%, rgba(255, 255, 255, 0.24) 0%, rgba(153, 153, 153, 0) 100%)',
                    }),
                    '&.MuiPaper-root .MuiButtonBase-root .MuiAccordionSummary-expandIconWrapper .MuiSvgIcon-root':
                      {
                        fill: expanded !== 'panel4' ? 'white' : 'black',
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
                            color: expanded !== 'panel4' ? 'white' : 'black',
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
                      {cachedChecklistItems?.slice(8, 11)?.map((item) => (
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
                          <span className="primary-font-semibold">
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
