export const useBeatRoutePlnning = () => {
  const teamMembersList = [
    { label: 'Alice Johnson', value: 'alice_johnson' },
    { label: 'Michael Smith', value: 'michael_smith' },
    { label: 'Ravi Patel', value: 'ravi_patel' },
    { label: 'Emily Chen', value: 'emily_chen' },
    { label: 'Carlos Martinez', value: 'carlos_martinez' },
    { label: 'Fatima Al-Farsi', value: 'fatima_al_farsi' },
    { label: "James O'Connor", value: 'james_oconnor' },
    { label: 'Sophie Müller', value: 'sophie_muller' },
    { label: 'Liam Nguyen', value: 'liam_nguyen' },
    { label: 'Aisha Abiola', value: 'aisha_abiola' },
  ];

  const frequencyList = [
    { label: 'Weekly', value: 'Weekly' },
    { label: 'BiWeekly', value: 'BiWeekly' },
    { label: 'Monthly', value: 'Monthly' },
  ];

  return {
    teamMembersList,
    frequencyList,
  };
};
