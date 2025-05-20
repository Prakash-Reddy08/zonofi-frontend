import {
  dispatch,
  getActiveTourModuleIndex,
  getActiveTourTooltipIndex,
  getChecklistSidebarCompletionStatus,
  getIsTourActive,
  getUserId,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getTourProgress } from '@zonofi/seller-tour-stack';
import { useEffect, useState } from 'react';

export const useChecklistCards = () => {
  const userId = useAppSelector(getUserId);
  const activeTourModuleIndex = useAppSelector(getActiveTourModuleIndex);
  const isTourActive = useAppSelector(getIsTourActive);

  const [completionStatus, setCompletionStatus] = useState<any>({});

  const updatedChecklistItems = useAppSelector(
    getChecklistSidebarCompletionStatus
  )[userId];

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);

  const toKebabCase = (str) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  useEffect(() => {
    if (!updatedChecklistItems || updatedChecklistItems.length === 0) return;

    setCompletionStatus((prev) => {
      let newStatus = { ...prev };

      // Check Build Customer List (first 3 items)
      const buildCustomerCompleted = updatedChecklistItems
        .slice(0, 3)
        .every((item) => item?.isCompleted === true);
      newStatus['Build Customer List'] = buildCustomerCompleted;

      // Check Manage Catalog (next 3 items)
      const manageCatalogCompleted = updatedChecklistItems
        .slice(3, 6)
        .every((item) => item?.isCompleted === true);
      newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

      // Check Set Up WABA (next 2 items)
      const setupWABACompleted = updatedChecklistItems
        .slice(6, 8)
        .every((item) => item?.isCompleted === true);
      newStatus['Set Up WABA'] = setupWABACompleted;

      // Check Publish Campaign (next 3 items)
      const publishCampaignCompleted = updatedChecklistItems
        .slice(8, 11)
        .every((item) => item?.isCompleted === true);
      newStatus['Launch Your Campaign'] = publishCampaignCompleted;

      return newStatus;
    });
  }, [updatedChecklistItems]);

  useEffect(() => {
    getTourProgress();
    console.log('making tour false in useChecklistCard for home-screen');
    dispatch(updateIsTourActive(false));
  }, []);

  // useEffect(() => {
  //   if (
  //     activeTourTooltipIndex === 0 &&
  //     activeTourModuleIndex === 2 &&
  //     isTourActive
  //   ) {
  //     let el;
  //     dispatch(updateIsTourActive(false));
  //     let waitForElement = setInterval(() => {
  //       el = document.querySelector('.tour-waba-setup-content-wrapper');
  //       if (el) {
  //         console.log('found element after setup WABA click : ', el);
  //         dispatch(updateIsTourActive(true));
  //         clearInterval(waitForElement);
  //       }
  //     }, 300);
  //   }
  // }, [activeTourModuleIndex, activeTourTooltipIndex, isTourActive]);

  return {
    completionStatus,
    toKebabCase,
  };
};
