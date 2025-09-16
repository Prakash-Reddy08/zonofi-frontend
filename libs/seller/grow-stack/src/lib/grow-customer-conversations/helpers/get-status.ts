export const getStatus = (status: string, isAssigned: boolean = false) => {
  if (status === 'Open') {
    if (isAssigned) {
      return 'Assigned';
    }
    return 'Open';
  } else if (status === 'Close') {
    return 'Closed';
  } else {
    return 'In Progress';
  }
};
