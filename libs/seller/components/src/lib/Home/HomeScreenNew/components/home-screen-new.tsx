import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './home-screen-new.scss';
import { CustomSvg, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { Socket } from 'socket.io-client';
import usertour from 'usertour.js';
import { LinearProgress } from '@mui/material';
import { dispatch, updateShowChecklistSidebar } from '@zonofi/seller-rtk-store';

export interface HomeScreenNewProps {
  onClick: (item: any) => void;
  userId: string;
  // emitChecklistEvents: ({
  //   socket,
  //   sessionId,
  //   checklistItem,
  //   userID,
  //   path,
  // }: {
  //   socket: Socket;
  //   sessionId: string;
  //   checklistItem: any;
  //   userID: string;
  //   path: string;
  // }) => void;
  checklistItem: any;
  sessionId: any;
  newSellerName: string;
  cachedChecklistItems: any[];
  stepStates: any[];
}

export const HomeScreenNew: React.FC<HomeScreenNewProps> = ({
  onClick,
  newSellerName,
  cachedChecklistItems,
  stepStates,
  userId,
}) => {
  const [activeChecklistItem, setActiveChecklistItem] = useState<string | null>(
    () => {
      try {
        return cachedChecklistItems[0]?.id;
      } catch (e) {
        console.error('cached checklist items not found : ', e);
        return null;
      }
    }
  );

  const getIsCompleted = (id: string) => {
    const step = stepStates?.find((s) => s.id === id);
    return step?.isCompleted || false;
  };

  const handleStepClick = async (item: any) => {
    await onClick(item);
  };

  useEffect(() => {
    if (activeChecklistItem && cachedChecklistItems) {
      console.log('testing checklist items : ', cachedChecklistItems);
      const index = cachedChecklistItems.findIndex(
        (item) => item.id === activeChecklistItem
      );
      if (getIsCompleted(activeChecklistItem)) {
        if (index < cachedChecklistItems.length - 1) {
          const newIndex = index + 1;
          setActiveChecklistItem(cachedChecklistItems[newIndex]?.id);
        }
      }
    }
  }, [stepStates, cachedChecklistItems]); // Re-run when stepStates change

  console.log('cachedChecklistItems', cachedChecklistItems);
  const toKebabCase = (str) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  return (
    <div className="home-screen-new primary-font-regular">
      <div className="home-screen-new-header">
        <span className="home-screen-new-header-heading primary-font-semibold">
          {`Hello, ${newSellerName}.`}
        </span>
        <span className="home-screen-new-header-subheading">
          Welcome to Zotok
        </span>
      </div>

      <div className="home-screen-new-container">
        <div className="home-screen-new-container-bar"></div>
        <div className="home-screen-new-container-body">
          <div className="home-screen-new-container-body-header">
            <span className="home-screen-new-container-body-header-text">
              Explore ZöTok
            </span>
            <span className="home-screen-new-container-body-header-heading">
              Grow revenue by WhatsApp campaigns!{' '}
              <span role="img" aria-label="rocket">
                🚀
              </span>
            </span>
            <span className="home-screen-new-container-body-header-subheading">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>

          <div className="home-screen-new-container-body-progress-bar">
            <LinearProgress
              variant="determinate"
              value={0}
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
                alignItems: 'center',
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CheckComp}
                width={16}
                height={16}
                colors={{ fill: '#2ABB7F' }}
              />
              <span
                className="primary-font-semibold"
                style={{
                  fontSize: '14px',
                  lineHeight: '20px',
                  color: 'black',
                }}
              >
                0% complete
              </span>
            </div>
          </div>

          <div className="home-screen-new-container-body-steps">
            {cachedChecklistItems?.map((item, idx) => {
              console.log('testing checklist-items from map : ', item);
              const isCompleted = getIsCompleted(item.id);

              return (
                <div
                  key={item.id}
                  className={`${
                    activeChecklistItem === item?.id
                      ? 'border-container-selected'
                      : 'border-container'
                  }`}
                >
                  <div
                    className={`home-screen-new-container-body-steps-item`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveChecklistItem(item?.id);
                    }}
                  >
                    <div className="home-screen-new-container-body-steps-item-body">
                      <span className="home-screen-new-container-body-steps-item-body-label">
                        Step {idx + 1}
                      </span>

                      <div className="home-screen-new-container-body-steps-item-body-container">
                        <img
                          src={SHARED_PNGS[item?.imageKey]}
                          alt=""
                          className="home-screen-new-container-body-steps-item-body-container-image"
                        />
                        <div className="home-screen-new-container-body-steps-item-body-container-text">
                          <span className="home-screen-new-container-body-steps-item-body-container-text-heading primary-font-semibold">
                            {item?.name}
                          </span>
                          <span className="home-screen-new-container-body-steps-item-body-container-text-subheading">
                            {item?.description}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ZoButton
                      label={item?.buttonName}
                      disabled={
                        !(activeChecklistItem === item?.id) || isCompleted
                      }
                      onClick={async (e) => {
                        e.stopPropagation();
                        dispatch(updateShowChecklistSidebar(true));
                        await handleStepClick(item);
                      }}
                      className={`home-screen-new-container-body-steps-item-button ${toKebabCase(
                        item?.name
                      )} ${
                        activeChecklistItem === item?.id
                          ? 'button-selected'
                          : ''
                      } ${isCompleted ? 'button-completed' : ''}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
