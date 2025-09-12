import {
  dispatch,
  updateJTBDDataFromFirebase,
  updateJTBDEvents,
} from '@zonofi/seller-rtk-store';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

export async function fetchJTBDData() {
  const jtbdId = 'order_management_tour';

  const jtbdDocRef = doc(globalThis.sellerFirebasedb, 'jtbd_qa', jtbdId);
  const jtbdDocSnap = await getDoc(jtbdDocRef);

  if (!jtbdDocSnap.exists()) {
    throw new Error('JTBD document not found');
  }

  const jtbdTitle = jtbdDocSnap.data().title;

  const groupsRef = collection(
    globalThis.sellerFirebasedb,
    `jtbd_qa/${jtbdId}/groups`
  );
  const groupsSnapshot = await getDocs(groupsRef);

  const allEvents: string[] = [];
  const groupsData = await Promise.all(
    groupsSnapshot.docs.map(async (groupDoc) => {
      const groupId = groupDoc.id;
      const groupData = groupDoc.data();

      const itemsRef = collection(
        globalThis.sellerFirebasedb,
        `jtbd_qa/${jtbdId}/groups/${groupId}/items`
      );
      const itemsSnapshot = await getDocs(itemsRef);

      const itemsData = itemsSnapshot.docs.map((itemDoc) => {
        const itemData = itemDoc.data();

        if (itemData.event) {
          allEvents.push(itemData.event);
        }

        return {
          title: itemData.title,
          order: itemData.order,
          event: itemData.event,
          moduleId: groupDoc.id,
          stepId: itemDoc.id,
          navigateUrl: itemData.navigateUrl,
          tooltipConfig: itemData.tooltipConfig,
        };
      });

      itemsData.sort((a, b) => a.order - b.order);

      return {
        title: groupData.title,
        order: groupData.order,
        items: itemsData,
      };
    })
  );

  groupsData.sort((a, b) => a.order - b.order);

  dispatch(
    updateJTBDDataFromFirebase([
      {
        title: jtbdTitle,
        groups: groupsData,
      },
    ])
  );
  dispatch(updateJTBDEvents(allEvents));

  return [
    {
      title: jtbdTitle,
      groups: groupsData,
    },
  ];
}
