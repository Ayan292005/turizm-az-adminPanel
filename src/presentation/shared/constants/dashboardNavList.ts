type DashboardNavListType = {
  id: number;
  label: string;
  link: string;
};

export const dashboardNavList: DashboardNavListType[] = [
  {
    id: 1,
    label: 'Countries',
    link: '/dashboard/countries',
  },
  {
    id: 2,
    label: 'Citizenships',
    link: '/dashboard/citizenships',
  },
  {
    id: 3,
    label: 'Resident countries',
    link: '/dashboard/resident-countries',
  },
  {
    id: 4,
    label: 'Visa types',
    link: '/dashboard/visa-types',
  },
  {
    id: 5,
    label: 'Visa options',
    link: '/dashboard/visa-options',
  },
  {
    id: 6,
    label: 'Services',
    link: '/dashboard/services',
  },
  {
    id: 7,
    label: 'Promocodes',
    link: '/dashboard/promocodes',
  },
  {
    id: 8,
    label: 'Agents',
    link: '/dashboard/agents',
  },
  {
    id: 9,
    label: 'Visa applications',
    link: '/dashboard/visa-applications',
  },
  {
    id: 10,
    label: 'My visa applications',
    link: '/dashboard/my-visa-applications',
  },
  {
    id: 11,
    label: 'Users',
    link: '/dashboard/users',
  },
];
