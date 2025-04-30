import { ZoButton } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './home-screen-new.scss';
import { SHARED_PNGS } from '@zonofi/shared';
import { Socket } from 'socket.io-client';
import usertour from 'usertour.js';

export interface HomeScreenNewProps {
  onClick: (item: any) => void;
  userId: string;
  emitChecklistEvents: ({
    socket,
    sessionId,
    checklistItem,
    userID,
    path,
  }: {
    socket: Socket;
    sessionId: string;
    checklistItem: any;
    userID: string;
    path: string;
  }) => void;
  checklistItem: any;
  sessionId: any;
  newSellerName: string;
  cachedChecklistItems: any[];
  setCachedChecklistItems: (items: any[]) => void;
  stepStates: any[];
  setStepStates: (items: any[]) => void;
}

export const HomeScreenNew: React.FC<HomeScreenNewProps> = ({
  onClick,
  newSellerName,
  cachedChecklistItems,
  stepStates,
  setStepStates,
  userId,
}) => {
  const [activeChecklistItem, setActiveChecklistItem] = useState<number | null>(
    0
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getIsCompleted = (id: string) => {
    const step = stepStates.find((s) => s.id === id);
    return step?.isCompleted || false;
  };

  const handleStepClick = async (item: any) => {
    await onClick(item);
    setIsLoading(false);
  };

  useEffect(() => {
    usertour.identify(userId);
  }, [userId]);

  useEffect(() => {
    if (activeChecklistItem && cachedChecklistItems[activeChecklistItem]) {
      const currentItemId = cachedChecklistItems[activeChecklistItem].id;
      const isCurrentItemCompleted = getIsCompleted(currentItemId);

      if (isCurrentItemCompleted) {
        const nextIndex = activeChecklistItem + 1;
        if (nextIndex < cachedChecklistItems.length) {
          setActiveChecklistItem(nextIndex);
        } else setActiveChecklistItem(null);
      }
    }
  }, [stepStates]); // Re-run when stepStates change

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
              Grow revenue by WhatsApp campaigns! 🚀
            </span>
            <span className="home-screen-new-container-body-header-subheading">
              Follow the steps in sequence, clicking Create to complete each
              action, and track your progress with the indicator.
            </span>
          </div>

          <div className="home-screen-new-container-body-steps">
            {cachedChecklistItems?.map((item, idx) => {
              const isCompleted = getIsCompleted(item.id);

              return (
                <div
                  key={item.id}
                  className={`${
                    activeChecklistItem === idx
                      ? 'border-container-selected'
                      : 'border-container'
                  }`}
                >
                  <div
                    className={`home-screen-new-container-body-steps-item`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveChecklistItem(idx);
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
                      disabled={!(activeChecklistItem === idx) || isCompleted}
                      isLoading={activeChecklistItem === idx && isLoading}
                      onClick={async (e) => {
                        e.stopPropagation();
                        setIsLoading(true);
                        await handleStepClick(item);
                      }}
                      className={`home-screen-new-container-body-steps-item-button ${
                        activeChecklistItem === idx ? 'button-selected' : ''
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
