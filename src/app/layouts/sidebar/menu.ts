import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: 'MENU',
    isTitle: true,
    acces: ["ADMIN", "CLIENT"],
  },
  {
    id: 2,
    label: 'DASHBOARD',
    icon: 'ph-gauge',
    subItems: [],
    acces: ["ADMIN"],

  },
  {
    id: 9,
    label: 'DASHBOARD',
    icon: 'ph-gauge',
    subItems: [],
    acces: ["CLIENT"],

  },
  {
    id: 3,
    label: 'Dentexia',
    icon: 'ph-gear',
    acces: ["ADMIN"],
    subItems: [
      {
        id: 31,
        label: 'Accueil',
        icon: 'ph-house',
        link: 'acceuil'
      },
      {
        id: 32,
        label: 'Services',
        icon: 'ph-briefcase',
        link: 'service'
      },
      {
        id: 33,
        label: 'Design Dentaire',
        icon: 'ph-sparkle',
        link: 'design'
      }
    ]
  },
  {
    id: 4,
    label: 'APPS',
    isTitle: true
    , acces: ["ADMIN", "CLIENT"],
  },
  {
    id: 5,
    label: 'Clients',
    icon: 'ph-users',
    link: 'clients'
    , acces: ["ADMIN"],

    parentId: 4
  },
  {
    id: 6,
    label: 'Commande-Types',
    icon: 'ph-receipt',
    link: 'types',
    acces: ["ADMIN"],

    parentId: 4
  },
  {
    id: 6,
    label: 'Commandes',
    icon: 'ph-shopping-cart',
    link: 'commandes',
    acces: ["ADMIN"],

    parentId: 4
  },


  {
    id: 9,
    label: 'Profile',
    icon: 'ph-user',
    link: 'profile',
    acces: ["CLIENT"],
    parentId: 4
  },
  {
    id: 10,
    label: 'Commandes',
    icon: 'ph-shopping-cart',
    link: '/client',
    acces: ["CLIENT"],
    parentId: 4
  },


];
