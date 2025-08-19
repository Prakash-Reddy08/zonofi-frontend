import { FirebaseTourProgress } from '@zonofi/seller-rtk-store';
import { updateTourProgress } from './firebase-controller';

export const getActiveItemIndex = (
  itemIdFromUpdateTourProgress: string,
  tourDataFromUpdateTourProgress: any[],
) => {
  const itemOrderInFirebase = tourDataFromUpdateTourProgress.find(
    (item) => item.id === itemIdFromUpdateTourProgress,
  )?.order;

  console.log(
    'received itemOrderInFirebase: ',
    itemOrderInFirebase,
    'itemOrderInFirebase + 1: ',
    itemOrderInFirebase + 1,
  );

  if (itemOrderInFirebase <= tourDataFromUpdateTourProgress?.length) {
    return itemOrderInFirebase + 1;
  } else {
    return itemOrderInFirebase;
  }
};

export const updateTourItemsThroughNormalFlow = (
  isTourActive: boolean,
  tourDataFromFirebase: FirebaseTourProgress[],
  order: number,
) => {
  if (!isTourActive && tourDataFromFirebase) {
    console.log('completing step 1 through normal flow');
    const reviewCustomerListItem = tourDataFromFirebase?.find(
      (item) => item?.order === order,
    );
    if (
      reviewCustomerListItem &&
      reviewCustomerListItem?.status === 'pending'
    ) {
      console.log('found review customer list item : ', reviewCustomerListItem);
      updateTourProgress(reviewCustomerListItem?.id);
    } else {
      console.log(
        'no need to update review customer list already completed through normal flow',
      );
    }
  }
};
