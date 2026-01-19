import {
  BedDouble,
  CircleUserRound,
  Earth,
  House,
  MailQuestion,
  Mails,
  Plane,
  UsersRound,
} from 'lucide-react';
import { ReactElement } from 'react';

type SidebarList = {
  id: number;
  label: string;
  link: string;
  icon: ReactElement;
};

export const sidebarList: SidebarList[] = [
  {
    id: 1,
    icon: <House />,
    label: 'Main Page',
    link: '/',
  },
  {
    id: 2,
    icon: <Earth />,
    label: 'Directions',
    link: '/directions',
  },
  {
    id: 3,
    icon: <Plane />,
    label: 'Tours',
    link: '/tours',
  },
  {
    id: 4,
    icon: <BedDouble />,
    label: 'Hotels',
    link: '/hotels',
  },
  {
    id: 5,
    icon: <CircleUserRound />,
    label: 'Users',
    link: '/users',
  },
  {
    id: 6,
    icon: <MailQuestion />,
    label: 'My requests',
    link: '/myrequests',
  },
  {
    id: 7,
    icon: <Mails />,
    label: 'All requests',
    link: '/requests',
  },
  {
    id: 8,
    icon: <UsersRound />,
    label: 'Clients',
    link: '/clients',
  },
];
