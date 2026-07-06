import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const isTrusted = process.env.DATABASE_TRUSTED_CONNECTION === 'true';

// Load correct driver dynamically to support both SQL Server Authentication and Windows Authentication
const sql = isTrusted
  ? (await import('mssql/msnodesqlv8.js')).default
  : (await import('mssql')).default;

let config;
if (isTrusted) {
  const driverName = process.env.DATABASE_ODBC_DRIVER || 'ODBC Driver 17 for SQL Server';
  const server = process.env.DATABASE_HOST || 'localhost';
  const database = process.env.DATABASE_NAME || 'BakeryCookieNew';
  
  config = {
    connectionString: `Driver={${driverName}};Server=${server};Database=${database};Trusted_Connection=yes;`,
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000
    }
  };
  console.log(`Using Windows Authentication (msnodesqlv8) with Driver: ${driverName}`);
} else {
  config = {
    user: process.env.DATABASE_USERNAME || process.env.DB_USER || process.env.MSSQL_USER || 'sa',
    password: process.env.passwordDatabase || process.env.DATABASE_PASSWORD || process.env.DB_PASSWORD || process.env.MSSQL_PASSWORD || '',
    server: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT || 1433),
    database: process.env.DATABASE_NAME || 'BakeryCookieNew',
    options: {
      encrypt: process.env.DATABASE_ENCRYPT === 'true',
      trustServerCertificate: true, // Crucial for local development with self-signed certs
      enableArithAbort: true
    },
    pool: {
      max: 10,
      min: 0,
      idleTimeoutMillis: 30000
    }
  };
  
  if (!process.env.DATABASE_USERNAME && !process.env.DB_USER && !process.env.MSSQL_USER) {
    console.warn('No MSSQL username configured. Defaulting to "sa". Update backend/.env with DATABASE_USERNAME and passwordDatabase if your server uses different credentials.');
  }
}

let pool;
const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(p => {
    console.log('MSSQL successfully connected');
    pool = p;
    return p;
  })
  .catch(err => {
    console.error('MSSQL Connection Failed! Check backend/.env for database settings. Error:', err.message || err);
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