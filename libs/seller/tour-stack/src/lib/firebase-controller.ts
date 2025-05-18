import {
  FirebaseTourProgress,
  dispatch,
  getUserId,
  store,
  updateActiveChecklistItemIndex,
  updateActiveTourModuleIndex,
  updateTourDataFromFirebase,
} from '@zonofi/seller-rtk-store';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

export const getTourProgress = async () => {
  console.log('Getting firebase tour data');
  const userId = getUserId(store.getState());

  const checklistRef = collection(
    globalThis.sellerFirebasedb,
    'users',
    '37637d24-2cc3-41d5-850d-81f2b2c44ee4',
    'checklist'
  );
  const snapshot = await getDocs(checklistRef);

  console.log('snapshot: ', snapshot);
  //@ts-ignore
  const dataFromFirebase: FirebaseTourProgress[] = snapshot.docs.map((doc) => {
    const data = doc.data();

    return { id: doc.id, ...data };
  });

  const previouslyCompletedStepIndex = dataFromFirebase
    ?.sort((a, b) => a.order - b.order)
    ?.filter((i) => i?.status === 'completed')?.length;

  let activeStep = 0;

  if (previouslyCompletedStepIndex + 1 < dataFromFirebase?.length) {
    activeStep = previouslyCompletedStepIndex + 1;
  } else {
    activeStep = previouslyCompletedStepIndex;
  }

  dispatch(updateActiveChecklistItemIndex(activeStep));
  dispatch(updateTourDataFromFirebase(dataFromFirebase));

  const getActiveContainerIndex = (checklistItemIndex: number) => {
    let temp = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8],
      [9, 10, 11],
    ];
    return temp.findIndex((i) => i?.includes(checklistItemIndex));
  };

  dispatch(updateActiveTourModuleIndex(getActiveContainerIndex(activeStep)));

  return;
};

export const updateTourProgress = async (itemId: string) => {
  const userId = getUserId(store.getState());
  const itemRef = doc(
    globalThis.sellerFirebasedb,
    'users',
    userId,
    'checklist',
    itemId
  );
  await updateDoc(itemRef, {
    status: 'completed',
    updatedAt: new Date().toISOString(),
  });

  getTourProgress();
};
