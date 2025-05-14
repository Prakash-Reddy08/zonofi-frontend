import {
  dispatch,
  updateChecklistTemplateSidebar,
} from '@zonofi/seller-rtk-store';
import {
  collection,
  addDoc,
  getDocs,
  query,
  limit,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';

export interface TemplateItemsInterface {
  title: string;
  order: number;
  category: string;
}

export const TemplateItems: TemplateItemsInterface[] = [
  {
    title: 'Review Customer List',
    order: 1,
    category: 'Build Customer List',
  },
  {
    title: 'View and Edit Customers',
    order: 2,
    category: 'Build Customer List',
  },
  {
    title: 'Add Customer',
    order: 3,
    category: 'Build Customer List',
  },
  {
    title: 'Review Product List',
    order: 4,
    category: 'Create Your Digital Catalog',
  },
  {
    title: 'View and Edit Products',
    order: 5,
    category: 'Create Your Digital Catalog',
  },
  {
    title: 'Add Product',
    order: 6,
    category: 'Create Your Digital Catalog',
  },
  {
    title: 'Generate WABA Link',
    order: 7,
    category: 'Set Up WABA',
  },
  {
    title: 'WABA Sign Up',
    order: 8,
    category: 'Set Up WABA',
  },
  {
    title: 'Review Campaign List',
    order: 9,
    category: 'Launch Your Campaign',
  },
  {
    title: 'View and Edit Campaign',
    order: 10,
    category: 'Launch Your Campaign',
  },
  {
    title: 'Create Campaign',
    order: 11,
    category: 'Launch Your Campaign',
  },
];

/**
 * Forcefully recreates the template checklist in Firestore
 * @returns {Promise<boolean>} Whether the template was created
 */
globalThis.createTemplateChecklist = async () => {
  try {
    const templateRef = collection(
      globalThis.sellerFirebasedb,
      'checklist_template'
    );

    // Fetch existing docs
    const snapshot = await getDocs(templateRef);

    // Delete existing docs if any
    const deletionPromises = snapshot.docs.map(async (existingDoc) => {
      console.log(`Deleting existing template doc: ${existingDoc.id}`);
      await deleteDoc(
        doc(globalThis.sellerFirebasedb, 'checklist_template', existingDoc.id)
      );
    });

    // Wait for all deletions
    await Promise.all(deletionPromises);

    // Add template items
    const addPromises = TemplateItems.map(async (item) => {
      const docRef = await addDoc(templateRef, {
        ...item,
        createdAt: new Date().toISOString(),
        status: 'pending',
      });
      console.log(`Added template item: ${item.title} with ID: ${docRef.id}`);
      return docRef;
    });

    // Wait for all additions
    await Promise.all(addPromises);

    console.log('Checklist template created successfully');
    return true;
  } catch (e) {
    console.error('Error creating checklist template: ', e);
    return false;
  }
};

/**
 * Retrieves the checklist template from Firestore with detailed logging
 * @returns {Promise<Array>} Array of checklist template items
 */
export const getChecklistTemplate = async () => {
  try {
    console.log('Loaded getChecklistTemplate, continuing execution');
    const templateRef = collection(
      globalThis.sellerFirebasedb,
      'checklist_template'
    );

    const snapshot = await getDocs(templateRef);
    const querySnapshot = await getDocs(templateRef);
    console.log('query snapshot : ', querySnapshot);
    querySnapshot.forEach((doc) => {
      console.log(doc.id, ' => ', doc.data());
    });
    console.log('snapshot of firebase doc : ', snapshot);
    const templateItems = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log('Total template items found:', templateItems.length);
    console.log('Checklist template:', templateItems);

    // Log each item in detail
    templateItems.forEach((item, index) => {
      console.log(`Item ${index + 1}:`, JSON.stringify(item, null, 2));
    });

    dispatch(updateChecklistTemplateSidebar(templateItems));

    return templateItems;
  } catch (e) {
    console.error('Error getting checklist template: ', e);
    return [];
  }
};

/**
 * Clones the template checklist for a specific user
 * @param {string} userId - The ID of the user to clone the template for
 * @returns {Promise<Array>} Array of created checklist items
 */
globalThis.cloneTemplateChecklistForUser = async (userId) => {
  try {
    // First, get the template
    const templateItems = await globalThis.getChecklistTemplate();

    // Create a new collection for the user's checklist
    const userChecklistRef = collection(
      globalThis.sellerFirebasedb,
      'users',
      userId,
      'checklist'
    );

    // Clone template items for the user
    const clonedItems = [];
    for (const item of templateItems) {
      const clonedItem = {
        title: item.title,
        category: item.category,
        status: 'pending',
        createdAt: new Date().toISOString(),
        templateId: item.id, // Keep reference to original template
      };

      const docRef = await addDoc(userChecklistRef, clonedItem);
      clonedItems.push({ id: docRef.id, ...clonedItem });
    }

    console.log(`Cloned checklist template for user ${userId}`);
    return clonedItems;
  } catch (e) {
    console.error(`Error cloning checklist template for user: `, e);
    return [];
  }
};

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

export const updateChecklistStatusTest = async (
  userId: string,
  itemId: string,
  newStatus: string
) => {
  const itemRef = doc(
    globalThis.sellerFirebasedb,
    'users',
    userId,
    'checklist',
    itemId
  );
  await updateDoc(itemRef, {
    status: newStatus,
    updatedAt: new Date().toISOString(),
  });
};

export const getChecklistItemsTest = async (userId: string) => {
  const checklistRef = collection(
    globalThis.sellerFirebasedb,
    'users',
    userId,
    'checklist'
  );
  const snapshot = await getDocs(checklistRef);
  console.log(
    'user specific checklist doc : ',
    snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
  );
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const addChecklistItemsTest = async (
  userId: string,
  title: string,
  status = 'pending'
) => {
  const checklistRef = collection(
    globalThis.sellerFirebasedb,
    'users',
    userId,
    'checklist'
  );
  const docRef = await addDoc(checklistRef, {
    title,
    status,
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
};

// Maintain compatibility with global methods if needed
if (typeof globalThis !== 'undefined') {
  globalThis.getChecklistTemplate = getChecklistTemplate;
  globalThis.initializeUserChecklist = initializeUserChecklist;
  globalThis.getChecklistItemTest = getChecklistItemsTest;
  globalThis.updateChecklistStatusTest = updateChecklistStatusTest;
  globalThis.addChecklistItemsTest = addChecklistItemsTest;
}
