import React from 'react';
import { Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { CustomSvg, SHARED_SVGS, SpotlightCard } from '@zonofi/shared';
import { SidebarCustomerChecklist } from '../types';

export const SidebarProductChecklist: React.FC<SidebarCustomerChecklist> = ({
  expanded,
  getChecklistItemCompletionStatus,
  handleChange,
  updatedCachedChecklistItems,
  handleChecklistItemClick,
  getActiveChecklistItem,
}) => {
  return expanded !== 'panel2' ? (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '6px',
        padding: getChecklistItemCompletionStatus('Create Your Digital Catalog')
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
          getChecklistItemCompletionStatus('Create Your Digital Catalog')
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
                '&.MuiAccordionSummary-root .MuiAccordionSummary-content': {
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
                  <SHARED_SVGS.ManageCatalogueComp width={22} height={22} />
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
              '&.MuiAccordionSummary-root .MuiAccordionSummary-content': {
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
                  STEP 2{' '}
                  {getChecklistItemCompletionStatus(
                    'Create Your Digital Catalog'
                  ) && '- Completed'}
                </span>
              )}
              <div style={{ display: 'flex', gap: '4px' }}>
                <SHARED_SVGS.ManageCatalogueComp width={22} height={22} />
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
                  key={item?.id}
                  style={{
                    display: 'flex',
                    gap: '6px',
                    padding: '2px 0px 2px 0px',
                    boxSizing: 'border-box',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    handleChecklistItemClick(item);
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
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
                        colors={{
                          fill: item?.isCompleted
                            ? 'var(--secondary-green-p-g6)'
                            : getActiveChecklistItem(item)
                            ? '#32A7E8'
                            : '#8C8C8C',
                        }}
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
                        item?.isCompleted || getActiveChecklistItem(item)
                          ? 'semibold'
                          : 'regular'
                      }`}
                      style={{
                        color: getActiveChecklistItem(item)
                          ? '#32A7E8'
                          : '#595959',
                      }}
                    >
                      {item?.title}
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
                </div>
              ))}
            </div>
          </AccordionDetails>
        </Accordion>
      </div>
    </div>
  );
};
