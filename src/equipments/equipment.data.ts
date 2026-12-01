
export type EquipmentType =
  | 'camera'
  | 'laptop'
  | 'sensor'
  | 'projector';

export type EquipmentStatus =
  | 'available'
  | 'borrowed'
  | 'repair';

export interface Equipment {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6',
    type: 'camera',
    status: 'available',
    pricePerDay: 500,
    year: 2565,
  },
  {
    id: 2,
    name: 'Sony A7 III',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 450,
    year: 2563,
  },
  {
    id: 3,
    name: 'MacBook Pro M2',
    type: 'laptop',
    status: 'available',
    pricePerDay: 800,
    year: 2566,
  },
  {
    id: 4,
    name: 'Dell XPS 15',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 600,
    year: 2564,
  },
  {
    id: 5,
    name: 'Arduino Sensor Kit',
    type: 'sensor',
    status: 'available',
    pricePerDay: 150,
    year: 2562,
  },
  {
    id: 6,
    name: 'Temperature Sensor',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 100,
    year: 2561,
  },
  {
    id: 7,
    name: 'Epson Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 350,
    year: 2565,
  },
  {
    id: 8,
    name: 'BenQ Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 300,
    year: 2560,
  },
  {
    id: 9,
    name: 'Nikon Z6',
    type: 'camera',
    status: 'available',
    pricePerDay: 550,
    year: 2567,
  },
  {
    id: 10,
    name: 'Lenovo ThinkPad',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2563,
  },
];
