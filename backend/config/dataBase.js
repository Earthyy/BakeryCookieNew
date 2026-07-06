import sql from 'mssql';
import dotenv from 'dotenv';
dotenv.config();

const config = {
  user: process.env.DATABASE_USERNAME,
  password: process.env.passwordDatabase,
  server: process.env.DATABASE_HOST,
  database: process.env.DATABASE_NAME,
  options: {
    encrypt: false, // Set to true if on Azure or production cloud
    trustServerCertificate: true // Crucial for local development with self-signed certs
  }
};

let pool;
const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(p => {
    console.log('MSSQL successfully connected');
    pool = p;
    return p;
  })
  .catch(err => {
    console.error('MSSQL Connection Failed! Config: ', err);
    throw err;
  });

const db = {
  query: async (queryStr, params, callback) => {
    // Handle overloaded query(queryStr, callback)
    if (typeof params === 'function') {
      callback = params;
      params = [];
    }

    if (params === undefined) {
      params = [];
    } else if (!Array.isArray(params)) {
      params = [params];
    }

    try {
      await poolPromise;
      const request = pool.request();

      let mssqlQuery = queryStr;

      // 1. Detect bulk insert: ends with "VALUES ?" and params[0] is array of arrays (nested array)
      if (queryStr.toUpperCase().includes('VALUES ?') && Array.isArray(params[0]) && Array.isArray(params[0][0])) {
        const rows = params[0];
        const valuePlaceholders = [];

        rows.forEach((row, rowIndex) => {
          const rowPlaceholders = [];
          row.forEach((val, colIndex) => {
            const paramName = `bulk_${rowIndex}_${colIndex}`;
            rowPlaceholders.push(`@${paramName}`);
            request.input(paramName, val);
          });
          valuePlaceholders.push(`(${rowPlaceholders.join(', ')})`);
        });

        // Replace "VALUES ?" or "VALUES?" with dynamic placeholders
        mssqlQuery = mssqlQuery.replace(/VALUES\s*\?/i, `VALUES ${valuePlaceholders.join(', ')}`);
      } else {
        // 2. Standard parameterized query: Replace "?" MySQL placeholder with "@paramX" for MSSQL
        let placeholderIndex = 0;
        let nextIndex = mssqlQuery.indexOf('?');
        while (nextIndex !== -1 && placeholderIndex < params.length) {
          const paramName = `param${placeholderIndex}`;
          const paramValue = params[placeholderIndex];
          mssqlQuery = mssqlQuery.substring(0, nextIndex) + `@${paramName}` + mssqlQuery.substring(nextIndex + 1);
          request.input(paramName, paramValue);
          placeholderIndex++;
          nextIndex = mssqlQuery.indexOf('?');
        }
      }

      console.log('Executing MSSQL: ', mssqlQuery);
      const result = await request.query(mssqlQuery);

      // MySQL driver returns rows as a flat array. MSSQL tedious driver returns them inside recordset.
      let outputData = result.recordset || [];

      // If this is an INSERT/UPDATE/DELETE statement, mysql driver expects metadata like { affectedRows, insertId }
      if (!result.recordset) {
        outputData = {
          affectedRows: result.rowsAffected[0] || 0,
          insertId: 0 // Mock insertId (MSSQL handles primary keys using IDENTITY(1,1))
        };
      }

      callback(null, outputData);
    } catch (err) {
      console.error('MSSQL Query Error: ', err, 'Original SQL: ', queryStr);
      callback(err, null);
    }
  }
};

export default db;