export interface Student {
  id: number;
  name: string;
  rollNumber: string;
  department: string;
  image: string;
  email: string;
  year: string;
}

export const students: Student[] = [
  {
    id: 101,
    name: 'Rahul Kumar',
    rollNumber: '23CSE001',
    department: 'CSE',
    image: 'https://i.pravatar.cc/150?img=12',
    email: 'rahul@example.com',
    year: '3rd Year'
  },
  {
    id: 102,
    name: 'Priya Sharma',
    rollNumber: '23ECE002',
    department: 'ECE',
    image: 'https://i.pravatar.cc/150?img=47',
    email: 'priya@example.com',
    year: '3rd Year'
  },
  {
    id: 103,
    name: 'Arjun Reddy',
    rollNumber: '23IT003',
    department: 'IT',
    image: 'https://i.pravatar.cc/150?img=13',
    email: 'arjun@example.com',
    year: '3rd Year'
  },
  {
    id: 104,
    name: 'Sneha Patel',
    rollNumber: '23CSE004',
    department: 'CSE',
    image: 'https://i.pravatar.cc/150?img=44',
    email: 'sneha@example.com',
    year: '3rd Year'
  },
  {
    id: 105,
    name: 'Vikram Singh',
    rollNumber: '23ECE005',
    department: 'ECE',
    image: 'https://i.pravatar.cc/150?img=14',
    email: 'vikram@example.com',
    year: '3rd Year'
  },
  {
    id: 106,
    name: 'Ananya Rao',
    rollNumber: '23IT006',
    department: 'IT',
    image: 'https://i.pravatar.cc/150?img=45',
    email: 'ananya@example.com',
    year: '3rd Year'
  }
];