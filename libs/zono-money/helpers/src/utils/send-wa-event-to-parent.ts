export const sendWAEventToParent = () => {
  window.parent.postMessage(
    {
      source: 'iframe',
      type: 'BACK_TO_WHATSAPP_CLICKED',
      payload: {
        goBackToWhatsapp: true,
      },
    },
    '*'
  );
};
