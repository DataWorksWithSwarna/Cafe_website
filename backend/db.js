const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'cozyclaws',
    password: 'Geniusme2@',
    port: 5432,
});

module.exports = pool;