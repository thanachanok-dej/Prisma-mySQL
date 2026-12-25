<<<<<<< HEAD
export const EQUIPMENT_TYPES = ['camera', 'laptop', 'sensor', 'projector'] as const;
export const EQUIPMENT_STATUSES = ['available', 'borrowed', 'repair'] as const;

export type EquipmentType = (typeof EQUIPMENT_TYPES)[number];
export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 300, year: 2565 },
  { id: 2, name: 'กล้อง Sony A6400', type: 'camera', status: 'borrowed', pricePerDay: 350, year: 2563 },
  { id: 3, name: 'โน้ตบุ๊ก Dell Latitude 5440', type: 'laptop', status: 'available', pricePerDay: 200, year: 2566 },
  { id: 4, name: 'โน้ตบุ๊ก Lenovo ThinkPad T14', type: 'laptop', status: 'repair', pricePerDay: 200, year: 2562 },
  { id: 5, name: 'โน้ตบุ๊ก MacBook Air M2', type: 'laptop', status: 'borrowed', pricePerDay: 400, year: 2566 },
  { id: 6, name: 'เซนเซอร์อุณหภูมิ DHT22', type: 'sensor', status: 'available', pricePerDay: 50, year: 2567 },
  { id: 7, name: 'เซนเซอร์ระยะ HC-SR04', type: 'sensor', status: 'available', pricePerDay: 30, year: 2564 },
  { id: 8, name: 'โปรเจกเตอร์ Epson EB-X06', type: 'projector', status: 'available', pricePerDay: 500, year: 2561 },
  { id: 9, name: 'โปรเจกเตอร์ BenQ MW550', type: 'projector', status: 'repair', pricePerDay: 450, year: 2560 },
  { id: 10, name: 'กล้อง GoPro Hero 11', type: 'camera', status: 'available', pricePerDay: 250, year: 2566 },
];
=======
export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string; // 1 ถึง 120 อักขระ
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number; // จำนวนเต็ม 0 ถึง 5000
  year: number; // จำนวนเต็ม 2550 ถึง 2569 (พ.ศ.)
};

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6',
    type: 'camera',
    status: 'available',
    pricePerDay: 1500,
    year: 2563,
  },
  {
    id: 2,
    name: 'Sony Alpha A7 III',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 1800,
    year: 2562,
  },
  {
    id: 3,
    name: 'MacBook Pro 14 นิ้ว',
    type: 'laptop',
    status: 'available',
    pricePerDay: 900,
    year: 2566,
  },
  {
    id: 4,
    name: 'Dell XPS 15',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 700,
    year: 2564,
  },
  {
    id: 5,
    name: 'Lenovo ThinkPad X1 Carbon',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 600,
    year: 2565,
  },
  {
    id: 6,
    name: 'เซนเซอร์วัดอุณหภูมิ DHT22',
    type: 'sensor',
    status: 'available',
    pricePerDay: 50,
    year: 2567,
  },
  {
    id: 7,
    name: 'เซนเซอร์ตรวจจับความเคลื่อนไหว PIR',
    type: 'sensor',
    status: 'available',
    pricePerDay: 0,
    year: 2568,
  },
  {
    id: 8,
    name: 'Epson EB-X49 Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 1200,
    year: 2561,
  },
  {
    id: 9,
    name: 'BenQ MW535A Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 1000,
    year: 2560,
  },
  {
    id: 10,
    name: 'Nikon Z6 II',
    type: 'camera',
    status: 'available',
    pricePerDay: 5000,
    year: 2569,
  },
];
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
