const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@ikappalec.com',
    password: bcrypt.hashSync('123456', 10),
    isAdmin: true,
    companyName: 'IKappal East Africa Limited',
    companyType: 'industrial',
    address: {
      street: 'Britam Tower, Hospital Road',
      city: 'Nairobi',
      postalCode: '00100',
      country: 'Kenya',
    },
  },
  {
    name: 'John Kimani',
    email: 'john@example.com',
    password: bcrypt.hashSync('123456', 10),
    isAdmin: false,
    companyName: 'ABC Laboratories',
    companyType: 'laboratory',
    taxId: 'KE12345678',
    phoneNumber: '+254700123456',
    address: {
      street: 'Kenyatta Avenue',
      city: 'Nairobi',
      postalCode: '00100',
      country: 'Kenya',
    },
  },
  {
    name: 'Jane Omondi',
    email: 'jane@example.com',
    password: bcrypt.hashSync('123456', 10),
    isAdmin: false,
    companyName: 'Safe Construction Ltd',
    companyType: 'construction',
    taxId: 'KE87654321',
    phoneNumber: '+254711987654',
    address: {
      street: 'Mombasa Road',
      city: 'Nairobi',
      postalCode: '00200',
      country: 'Kenya',
    },
  },
];

module.exports = users;
