import { AllContactsData } from '@zonofi/seller-rtk-store';

export const groupCustomersByInitial = (customers: AllContactsData[]) => {
  const sections: { [key: string]: AllContactsData[] } = {};

  customers.forEach((contact: AllContactsData) => {
    const initialChar = contact?.customerDetails?.name[0]?.toUpperCase();
    const sectionKey = /^[A-Z]$/.test(initialChar) ? initialChar : '#';

    if (!sections[sectionKey]) {
      sections[sectionKey] = [];
    }
    sections[sectionKey].push(contact);
  });

  return Object.keys(sections)
    .sort((a, b) => (a === '#' ? -1 : b === '#' ? 1 : a.localeCompare(b)))
    .map((title) => ({
      title,
      data: sections[title],
    }));
};
