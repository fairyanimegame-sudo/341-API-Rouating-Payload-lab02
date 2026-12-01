
export type BookingRoom =
  | 'R301'
  | 'R302'
  | 'R401'
  | 'R402';

export interface Booking {
  id: number;
  room: BookingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export type CreateBookingInput = Omit<Booking, 'id'>;

export type UpdateBookingInput =
  Partial<CreateBookingInput>;

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'Somchai',
    date: '2026-12-01',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'Somsri',
    date: '2026-12-01',
    startHour: 13,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'Anan',
    date: '2026-12-02',
    startHour: 10,
    hours: 3,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'Pimchanok',
    date: '2026-12-02',
    startHour: 14,
    hours: 2,
  },
  {
    id: 5,
    room: 'R301',
    bookedBy: 'Kittipong',
    date: '2026-12-03',
    startHour: 8,
    hours: 4,
  },
  {
    id: 6,
    room: 'R302',
    bookedBy: 'Nattaya',
    date: '2026-12-03',
    startHour: 15,
    hours: 2,
  },
  {
    id: 7,
    room: 'R401',
    bookedBy: 'Worawut',
    date: '2026-12-04',
    startHour: 11,
    hours: 1,
  },
  {
    id: 8,
    room: 'R402',
    bookedBy: 'Patchara',
    date: '2026-12-04',
    startHour: 16,
    hours: 2,
  },
  {
    id: 9,
    room: 'R301',
    bookedBy: 'Thanawat',
    date: '2026-12-05',
    startHour: 10,
    hours: 3,
  },
  {
    id: 10,
    room: 'R302',
    bookedBy: 'Siriporn',
    date: '2026-12-05',
    startHour: 18,
    hours: 1,
  },
];
