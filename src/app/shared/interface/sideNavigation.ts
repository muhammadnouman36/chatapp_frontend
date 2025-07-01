export interface NavItem {
  icon: string;
  label: string;
  click?: () => void;
}

export const defaultMainNavItems: NavItem[] = [
  { icon: 'fa-solid fa-message', label: 'All Chats' },
  { icon: 'fa-solid fa-briefcase', label: 'Work' },
  { icon: 'fa-solid fa-user-group', label: 'Friends' },
  { icon: 'fa-solid fa-newspaper', label: 'News' },
  { icon: 'fa-solid fa-box-archive', label: 'Archives' }
];

export const randomChatNav: NavItem[] = [
  // { icon: 'fa-solid fa-home', label: 'Home' }
];


export const defaultAccountNavItems = (logoutFn: () => void): NavItem[] => [
  { icon: 'fa-solid fa-user', label: 'Profile' },
  { icon: 'fa-solid fa-arrow-right-from-bracket', label: 'Logout', click: logoutFn }
];