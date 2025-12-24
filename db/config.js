// module.exports = {
//   username: process.env.DB_USERNAME,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   host: process.env.DB_HOST,
//   dialect: process.env.DB_DIALECT,
//   port: process.env.DB_PORT,
// };

require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASS || 'P@ssw0rd',
    database: process.env.DB_NAME || 'database',
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres', // или 'mysql', 'sqlite', 'mariadb', 'mssql'
    logging: console.log, // Можно отключить: false
    dialectOptions: {
      // для SSL подключения (часто используется в продакшене)
      // ssl: {
      //   require: true,
      //   rejectUnauthorized: false
      // }
    }
  },
  
  test: {
    username: process.env.TEST_DB_USER || 'postgres',
    password: process.env.TEST_DB_PASS || 'postgres',
    database: process.env.TEST_DB_NAME || 'database',
    host: process.env.TEST_DB_HOST || '127.0.0.1',
    port: process.env.TEST_DB_PORT || 5432,
    dialect: 'postgres',
    logging: false // Обычно логи отключают для тестов
  },
  
  production: {
    username: process.env.PROD_DB_USER,
    password: process.env.PROD_DB_PASS,
    database: process.env.PROD_DB_NAME,
    host: process.env.PROD_DB_HOST,
    port: process.env.PROD_DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    dialectOptions: {
      // Пример для PostgreSQL в облаке (Heroku, AWS RDS и т.д.)
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    }
  }
};