import {
  collection,
  addDoc,
  getDocs,
  query,
  limit,
  writeBatch,
  doc,
} from 'firebase/firestore';

export const initializeUserChecklist = async (userId: string) => {
  try {
    // Check if user's checklist already exists
    const userChecklistRef = collection(
      globalThis.sellerFirebasedb,
      'users',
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

globalThis.updateChecklistItems = async () => {
  try {
    const userRef = collection(globalThis.sellerFirebasedb, 'users');
    const usersSnapshot = await getDocs(userRef);

    console.log('usersSnapshot : ', usersSnapshot.docs);

    // for (const userDoc of usersSnapshot.docs) {
    //   const userId = userDoc.id;
    //   const checklistRef = collection(
    //     globalThis.sellerFirebasedb,
    //     'users',
    //     userId,
    //     'checklist'
    //   );
    //   const checklistSnapshot = await getDocs(checklistRef);
    //   console.log(
    //     `checklistSnapshot : userId : ${userId} : `,
    //     checklistSnapshot.docs
    //   );

    //   const batch = writeBatch(globalThis.sellerFirebasedb);
    //   const now = new Date().toISOString();

    //   checklistSnapshot.forEach((itemDoc) => {
    //     const itemData = itemDoc.data();
    //     console.log('itemData : ', itemData);
    //     if (itemData['order'] === 11) {
    //       const itemRef = doc(
    //         globalThis.sellerFirebasedb,
    //         'users',
    //         userId,
    //         'checklist',
    //         itemDoc.id
    //       );
    //       // batch.update(itemRef, {
    //       //   title: 'Launch Campaign',
    //       //   updatedAt: now,
    //       // });
    //     }
    //   });

    // if (hasUpdates) {
    //   await batch.commit();
    //   console.log(`Updated checklist items for user: ${userId}`);
    // }
  } catch (error) {
    // console.log('✅ All updates completed');
    console.error('❌ Error updating checklist items:', error);
  }
};
