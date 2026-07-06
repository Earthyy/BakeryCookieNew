import db from "./config/dataBase.js";

function queryPromise(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

async function run() {
  try {
    const tables = [
      "product",
      "material",
      "package",
      "package_category",
      "status_cart",
      "category_status_order",
      "status_order"
    ];
    for (const table of tables) {
      const data = await queryPromise(`SELECT * FROM ${table}`);
      console.log(`=== TABLE: ${table} ===`);
      console.log(data);
    }
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

run();
