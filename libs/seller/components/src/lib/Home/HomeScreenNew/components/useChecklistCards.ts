import {
  dispatch,
  getTourDataFromFirbase,
  updateIsTourActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getTourProgress } from '@zonofi/seller-tour-stack';
import { useEffect, useState } from 'react';

export const useChecklistCards = () => {
  const [completionStatus, setCompletionStatus] = useState<any>({});

  const tourDataFromFirebase = useAppSelector(getTourDataFromFirbase);

  const toKebabCase = (str) => {
    return str
      .replace(/([a-z])([A-Z])/g, '$1-$2') // add dash between camelCase
      .replace(/\s+|_+/g, '-') // replace spaces and underscores with dash
      .toLowerCase(); // convert to lowercase
  };

  useEffect(() => {
    if (!tourDataFromFirebase || tourDataFromFirebase.length === 0) return;

    setCompletionStatus((prev) => {
      let newStatus = { ...prev };

      // Check Build Customer List (first 3 items)
      const buildCustomerCompleted = tourDataFromFirebase
        .slice(0, 3)
        .every((item) => item?.status === 'completed');
      newStatus['Build Customer List'] = buildCustomerCompleted;

      // Check Manage Catalog (next 3 items)
      const manageCatalogCompleted = tourDataFromFirebase
        .slice(3, 6)
        .every((item) => item?.status === 'completed');
      newStatus['Create Your Digital Catalog'] = manageCatalogCompleted;

      // // Check Set Up WABA (next 2 items)
      // const setupWABACompleted = tourDataFromFirebase
      //   .slice(6, 8)
      //   .every((item) => item?.status === 'completed');
      // newStatus['Setup WABA'] = setupWABACompleted;

      // Check Publish Campaign (next 3 items)
      const publishCampaignCompleted = tourDataFromFirebase
        .slice(6, 9)
        .every((item) => item?.status === 'completed');
      newStatus['Launch Your Campaign'] = publishCampaignCompleted;

      return newStatus;
    });
  }, [tourDataFromFirebase]);

  useEffect(() => {
    getTourProgress();
    console.log('making tour false in useChecklistCard for home-screen');
    dispatch(updateIsTourActive(false));
  }, []);

  return {
    completionStatus,
    toKebabCase,
  };
};
