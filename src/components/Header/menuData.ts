import { Menu } from "@/types/Menu";

export const menuData: Menu[] = [
  {
    id: 1,
    title: "Home",
    newTab: false,
    path: "/",
  },
  {
    id: 2,
    title: "Collections",
    newTab: false,
    path: "/#collections",
    submenu: [
      {
        id: 21,
        title: "Home Decor",
        newTab: false,
        path: "/#home-decor",
      },
      {
        id: 22,
        title: "Women’s Clothing",
        newTab: false,
        path: "/#womens-clothing",
      },
      {
        id: 23,
        title: "Festive Specials",
        newTab: false,
        path: "/#festive-collections",
      },
      {
        id: 24,
        title: "Shop All",
        newTab: false,
        path: "/shop-with-sidebar",
      },
    ],
  },
  {
    id: 3,
    title: "Festive",
    newTab: false,
    path: "/#festive-collections",
  },
  {
    id: 6,
    title: "Stories",
    newTab: false,
    path: "/blogs/blog-grid",
    submenu: [
      {
        id: 61,
        title: "Lookbook",
        newTab: false,
        path: "/blogs/blog-grid",
      },
      {
        id: 62,
        title: "Gift Guide",
        newTab: false,
        path: "/blogs/blog-grid-with-sidebar",
      },
    ],
  },
  {
    id: 7,
    title: "Contact",
    newTab: false,
    path: "/contact",
  },
];
