import {
  FirebaseTourProgress,
  dispatch,
  getUserId,
  store,
  tourChecklistToModuleMap,
  updateActiveChecklistItemIndex,
  updateActiveChecklistItemIndexDB,
  updateActiveTourModuleIndex,
  updateTourDataFromFirebase,
} from '@zonofi/seller-rtk-store';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';

export const getTourProgress = async () => {
  console.log('Getting firebase tour data');
  const userId = getUserId(store.getState());

  console.log('userId from firebasecontroller :', userId);

  if (userId) {
    const checklistRef = collection(
      globalThis.sellerFirebasedb,
      'users',
      userId,
      'checklist'
    );
    console.log('collectionRef from firebasecontroller :', checklistRef);
    const snapshot = await getDocs(checklistRef);

    console.log('snapshot: ', snapshot);
    //@ts-ignore
    const dataFromFirebase: FirebaseTourProgress[] = snapshot.docs.map(
      (doc) => {
        const data = doc.data();

        return { id: doc.id, ...data };
      }
    );

    const previouslyCompletedStepIndex = dataFromFirebase
      ?.sort((a, b) => a.order - b.order)
      ?.filter((i) => i?.status === 'completed')?.length;

    let activeStep = 0;

    if (previouslyCompletedStepIndex + 1 < dataFromFirebase?.length) {
      activeStep = previouslyCompletedStepIndex + 1;
    } else {
      activeStep = previouslyCompletedStepIndex;
    }

    dispatch(updateActiveChecklistItemIndexDB(activeStep));
    dispatch(updateActiveChecklistItemIndex(activeStep));
    dispatch(updateTourDataFromFirebase(dataFromFirebase));

    const getActiveContainerIndex = (checklistItemIndex: number) => {
      return tourChecklistToModuleMap.findIndex((i) =>
        i?.includes(checklistItemIndex)
      );
    };

    dispatch(updateActiveTourModuleIndex(getActiveContainerIndex(activeStep)));
  }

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
