export const useAddSalesTeamDrawer = () => {
  const teamMemberOptions = [
    {
      icon: 'SHARVED_SVG.arrow',
      label: 'Admin',
      subValue:
        'Has complete access to all features on the platform, including the ability to create, view, update, and delete anything.',
      value: 'Admin',
    },
    {
      icon: 'SHARVED_SVG.user',
      label: 'Editor',
      subValue:
        'Can create, edit, and publish content, but cannot manage users or access system settings.',
      value: 'Editor',
    },
    {
      icon: 'SHARVED_SVG.eye',
      label: 'Viewer',
      subValue:
        'Has read-only access to all public data and reports, but cannot make changes.',
      value: 'Viewer',
    },
    {
      icon: 'SHARVED_SVG.shield',
      label: 'Moderator',
      subValue:
        'Can review and manage user-generated content, handle reports, and enforce community guidelines.',
      value: 'Moderator',
    },
    {
      icon: 'SHARVED_SVG.settings',
      label: 'Developer',
      subValue:
        'Has access to development tools and APIs, and can manage integrations and backend settings.',
      value: 'Developer',
    },
    {
      icon: 'SHARVED_SVG.team',
      label: 'Manager',
      subValue:
        'Can oversee team activity, assign roles, and monitor project progress, but cannot access global settings.',
      value: 'Manager',
    },
  ];

  return {
    teamMemberOptions,
  };
};
