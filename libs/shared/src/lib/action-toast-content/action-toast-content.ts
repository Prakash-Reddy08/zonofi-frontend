export type toastDataType = {
  actionPerformed: 'created' | 'moved' | 'renamed' | 'deleted' | 'copied';
  entity: 'folder' | 'channel' | 'link';
};

function toTitleCase(str: string) {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
  });
}

export type ActionToastContent = {
  title: string;
  description: string;
};

export const actionToastContent = (
  toastData: toastDataType
): ActionToastContent => {
  const actionPerformed = toastData.actionPerformed;
  const entity = toTitleCase(toastData.entity);

  return {
    title: `${entity} ${actionPerformed}`,
    description: `${entity} has been successfully ${actionPerformed}`,
  };
};
