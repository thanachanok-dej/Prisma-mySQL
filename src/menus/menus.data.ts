<<<<<<< HEAD
export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดกระเพราหมูสับ', shop: 'ร้านป้าแดง', category: 'rice', price: 50, spicyLevel: 4 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ร้านป้าแดง', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือ', shop: 'ร้านลุงสมชาย', category: 'noodle', price: 40, spicyLevel: 2 },
  { id: 4, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ร้านลุงสมชาย', category: 'noodle', price: 50, spicyLevel: 0 },
  { id: 5, name: 'ข้าวผัดต้มยำทะเล', shop: 'ครัวคุณนิด', category: 'rice', price: 70, spicyLevel: 5 },
  { id: 6, name: 'ชาเย็น', shop: 'ร้านน้ำหวาน', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 7, name: 'น้ำมะนาวโซดา', shop: 'ร้านน้ำหวาน', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'บัวลอยไข่หวาน', shop: 'ร้านขนมไทย', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 9, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านขนมไทย', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 10, name: 'ผัดไทยกุ้งสด', shop: 'ครัวคุณนิด', category: 'noodle', price: 80, spicyLevel: 1 },
];
=======
export class Menus {
  id: number;
  name: string;
  shop: string;
  category: string;
  price: number;
  spicyLevel: number;
}
export const menus: Menus[] = [
  {
    id: 1,
    name: 'ข้าวมันไก่',
    shop: 'ร้านป้าแดง',
    category: 'rice',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 2,
    name: 'ข้าวกะเพราหมูสับ',
    shop: 'ครัวคุณนิด',
    category: 'rice',
    price: 50,
    spicyLevel: 3,
  },
  {
    id: 3,
    name: 'ก๋วยเตี๋ยวเรือ',
    shop: 'ร้านป้าแดง',
    category: 'noodle',
    price: 40,
    spicyLevel: 2,
  },
  {
    id: 4,
    name: 'ข้าวซอยไก่',
    shop: 'ครัวคุณนิด',
    category: 'noodle',
    price: 60,
    spicyLevel: 1,
  },
  {
    id: 5,
    name: 'ชาไทยเย็น',
    shop: 'มุมชาชัก',
    category: 'drink',
    price: 25,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'กาแฟเย็น',
    shop: 'มุมชาชัก',
    category: 'drink',
    price: 30,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'ข้าวเหนียวมะม่วง',
    shop: 'หวานเจี๊ยบ',
    category: 'dessert',
    price: 70,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'บัวลอยไข่หวาน',
    shop: 'หวานเจี๊ยบ',
    category: 'dessert',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ผัดไทยกุ้งสด',
    shop: 'ร้านป้าแดง',
    category: 'noodle',
    price: 80,
    spicyLevel: 1,
  },
  {
    id: 10,
    name: 'ข้าวผัดพริกแกงหมู',
    shop: 'ครัวคุณนิด',
    category: 'rice',
    price: 55,
    spicyLevel: 5,
  },
];
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
