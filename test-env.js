require('dotenv').config();

console.log('.env:');
console.log( process.cwd());

console.log(
  'MONGO_URI:',
  process.env.MONGO_URI ?  + process.env.MONGO_URI : 'undefined'
);

console.log(
  'PORT:',
  process.env.PORT || ' undefined'
);

console.log(
  'NODE_ENV:',
  process.env.NODE_ENV || ' undefined'
);

console.log(
  'JWT_SECRET:',
  process.env.JWT_SECRET ? ' Defined' : 'undefined'
);
