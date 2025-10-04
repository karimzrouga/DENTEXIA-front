import { MenuItem } from "./menu.model";

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: 'MENU',
    isTitle: true
  },
  {
    id: 2,
    label: 'DASHBOARD',
    icon: 'ph-gauge',
    subItems: []
  },
  {
    id: 3,
    label: 'Dentexia',
    icon: 'ph-gear',
    subItems: [
      {
        id: 31,
        label: 'Accueil',
        icon: 'ph-house',
        link: 'setting/acceuil'
      },
      {
        id: 32,
        label: 'Services',
        icon: 'ph-briefcase',
        link: 'setting/service'
      },
      {
        id: 33,
        label: 'Design Dentaire',
        icon: 'ph-sparkle',
        link: 'setting/design'
      }
    ]
  },
  {
    id: 4,
    label: 'APPS',
    isTitle: true
  },
  {
    id: 5,
    label: 'Clients',
    icon: 'ph-users',
    link: '/apps/clients',
    parentId: 4
  },
  {
    id: 6,
    label: 'Commandes',
    icon: 'ph-shopping-cart',
    link: '/apps/commandes',
    parentId: 4
  },
  {
    id: 7,
    label: 'Factures',
    icon: 'ph-file-text',
    link: '/apps/factures',
    parentId: 4
  },
  {
    id: 8,
    label: 'Contact',
    icon: 'ph-phone',
    link: '/apps/contact',
    parentId: 4
  }
];
