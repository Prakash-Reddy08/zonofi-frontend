import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';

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
