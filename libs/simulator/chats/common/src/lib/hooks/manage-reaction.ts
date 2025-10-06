// File temporarily disabled due to missing dependencies
// TODO: Re-enable when simulator-store exports are fixed

// Stub export to prevent import errors
export const useManageReaction = () => {
  return {
    addReaction: () => Promise.resolve(),
    removeReaction: () => Promise.resolve(),
  };
};
