
export type MenuCategory =
  | 'rice'
  | 'noodle'
  | 'drink'
  | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  {
    id: 1,
    name: 'ข้าวกะเพราไก่ไข่ดาว',
    shop: 'ครัวลุงสม',
    category: 'rice',
    price: 55,
    spicyLevel: 3,
  },
  {
    id: 2,
    name: 'ข้าวผัดหมู',
    shop: 'ครัวลุงสม',
    category: 'rice',
    price: 50,
    spicyLevel: 1,
  },
  {
    id: 3,
    name: 'ก๋วยเตี๋ยวต้มยำหมู',
    shop: 'ก๋วยเตี๋ยวป้าจันทร์',
    category: 'noodle',
    price: 60,
    spicyLevel: 4,
  },
  {
    id: 4,
    name: 'ก๋วยเตี๋ยวน้ำใส',
    shop: 'ก๋วยเตี๋ยวป้าจันทร์',
    category: 'noodle',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 5,
    name: 'ชาเขียวเย็น',
    shop: 'Fresh Drink',
    category: 'drink',
    price: 35,
    spicyLevel: 0,
  },
  {
    id: 6,
    name: 'โกโก้เย็น',
    shop: 'Fresh Drink',
    category: 'drink',
    price: 40,
    spicyLevel: 0,
  },
  {
    id: 7,
    name: 'บัวลอยไข่หวาน',
    shop: 'หวานเย็น',
    category: 'dessert',
    price: 45,
    spicyLevel: 0,
  },
  {
    id: 8,
    name: 'ข้าวมันไก่',
    shop: 'ร้านอาหารตามสั่ง',
    category: 'rice',
    price: 50,
    spicyLevel: 0,
  },
  {
    id: 9,
    name: 'ผัดไทยกุ้งสด',
    shop: 'ร้านอาหารตามสั่ง',
    category: 'noodle',
    price: 70,
    spicyLevel: 2,
  },
  {
    id: 10,
    name: 'ลอดช่องน้ำกะทิ',
    shop: 'หวานเย็น',
    category: 'dessert',
    price: 30,
    spicyLevel: 0,
  },
];
