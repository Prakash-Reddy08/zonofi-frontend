import {
  FirebaseTourProgress,
  dispatch,
  getActiveTourModuleIndex,
  getTourDataFromFirbase,
  getUserId,
  getWorkspaces,
  store,
  tourChecklistToModuleMap,
  updateActiveChecklistItemIndex,
  updateActiveChecklistItemIndexDB,
  updateActiveTourModuleIndex,
  updateTourDataFromFirebase,
} from '@zonofi/seller-rtk-store';
import {
  collection,
  getDocs,
  updateDoc,
  doc,
  writeBatch,
  addDoc,
  query,
  limit,
} from 'firebase/firestore';
import { getActiveItemIndex } from './utilities';

const IS_PROD_ENV = process.env.NX_APP_ENV === 'PROD';

export const initializeUserWorkspace = async (userId: string) => {
  const workspaces = getWorkspaces(store.getState());
  const userWorkspaceRef = collection(
    globalThis.sellerFirebasedb,
    IS_PROD_ENV ? 'users_prod' : 'users_qa',
    userId,
    'workspaces'
  );
  const workspaceSnapshot = await getDocs(query(userWorkspaceRef, limit(1)));
  if (!workspaceSnapshot.empty) {
    console.log(`Workspace already initialized for user ${userId}`);
    return []; // Or return existing checklist if needed
  }

  for (const workspace of workspaces) {
    try {
      await addDoc(userWorkspaceRef, workspace);
      console.log(
        `added workspace ${workspace} collection in users_${
          IS_PROD_ENV ? 'prod' : 'qa'
        }/${userId}/workspaces`
      );
    } catch (e) {
      throw new Error(
        `Failed to add workspace ${workspace} collection in users_${
          IS_PROD_ENV ? 'prod' : 'qa'
        }/${userId}/workspaces : ${e}`
      );
    }
  }
  return {
    success: true,
    message: `Added workspaces succefully for user, ${userId}`,
    userId,
  };
};

// initialize checklist items in firebase
export const initializeUserChecklist = async (userId: string) => {
  try {
    // Check if user's checklist already exists
    const userChecklistRef = collection(
      globalThis.sellerFirebasedb,
      IS_PROD_ENV ? 'users_prod' : 'users_qa',
      userId,
      'checklist'
    );

    const checklistSnapshot = await getDocs(query(userChecklistRef, limit(1)));

    if (!checklistSnapshot.empty) {
      console.log(`Checklist already initialized for user ${userId}`);
      return []; // Or return existing checklist if needed
    }

    // Get the checklist template
    const templateRef = collection(
      globalThis.sellerFirebasedb,
      'checklist_template'
    );
    const snapshot = await getDocs(templateRef);

    const initializedItems = [];
    for (const docSnap of snapshot.docs) {
      const templateItem = docSnap.data();
      const initialItem = {
        title: templateItem['title'],
        category: templateItem['category'],
        order: templateItem['order'],
        status: 'pending',
        createdAt: new Date().toISOString(),
        templateId: docSnap.id,
      };

      const docRef = await addDoc(userChecklistRef, initialItem);
      initializedItems.push({
        id: docRef.id,
        ...initialItem,
      });
    }

    console.log(`Initialized checklist for user ${userId}`);
    return initializedItems;
  } catch (error) {
    console.error(`Error initializing checklist for user: `, error);
    return [];
  }
};

export const initializeAgentFlow = async (userId: string) => {
  try {
    const agentFlowItemsRef = collection(
      globalThis.sellerFirebasedb,
      IS_PROD_ENV ? 'users_prod' : 'users_qa',
      userId,
      'agent_flow'
    );

    const agentFlowItems = ['upload_knowledge', 'test_agent', 'waba_success'];

    const agentFlowItemsSnapshot = await getDocs(
      query(agentFlowItemsRef, limit(1))
    );

    if (!agentFlowItemsSnapshot.empty) {
      console.log(`Agent flow already initialized for user ${userId}`);
      return []; // Or return existing agent flow if needed
    }

    await addDoc(agentFlowItemsRef, {});
    console.log(`Initialized agent flow for user ${userId}`);
  } catch (error) {
    console.error(`Error initializing agent flow for user: `, error);
  }
};

// To get progress from firebase
export const getTourProgress = async () => {
  console.log('Getting firebase tour data');
  const userId = getUserId(store.getState());

  console.log('userId from firebasecontroller :', userId);

  if (userId) {
    const checklistRef = collection(
      globalThis.sellerFirebasedb,
      IS_PROD_ENV ? 'users_prod' : 'users_qa',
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
      return checklistItemIndex === 0
        ? 0
        : tourChecklistToModuleMap.findIndex((i) =>
            i?.includes(checklistItemIndex)
          );
    };
    console.log(
      'setting active tour module index to :',
      getActiveContainerIndex(activeStep),
      ' from : ',
      getActiveTourModuleIndex(store.getState())
    );
    dispatch(updateActiveTourModuleIndex(getActiveContainerIndex(activeStep)));
  }

  return;
};

// To update progress in firebase
export const updateTourProgress = async (itemId: string) => {
  const userId = getUserId(store.getState());
  const tourDataFromFirebase = getTourDataFromFirbase(store.getState());
  if (
    tourDataFromFirebase?.find((i) => i?.id === itemId)?.status !== 'completed'
  ) {
    const itemRef = doc(
      globalThis.sellerFirebasedb,
      IS_PROD_ENV ? 'users_prod' : 'users_qa',
      userId,
      'checklist',
      itemId
    );
    await updateDoc(itemRef, {
      status: 'completed',
      updatedAt: new Date().toISOString(),
    });

    getTourProgress();
  } else {
    dispatch(
      updateActiveChecklistItemIndex(
        getActiveItemIndex(itemId, tourDataFromFirebase)
      )
    );
    return;
  }
};

export const resetTourProgress = async (itemIds: string[]) => {
  const userId = getUserId(store.getState());
  const batch = writeBatch(globalThis.sellerFirebasedb);

  const now = new Date().toISOString();

  itemIds.forEach((itemId) => {
    const itemRef = doc(
      globalThis.sellerFirebasedb,
      IS_PROD_ENV ? 'users_prod' : 'users_qa',
      userId,
      'checklist',
      itemId
    );
    batch.update(itemRef, {
      status: 'pending',
      updatedAt: now,
    });
  });

  await batch.commit();

  getTourProgress();
};
