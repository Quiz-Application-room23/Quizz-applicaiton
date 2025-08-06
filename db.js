const mysql2 = require('mysql2')
const pool = mysql2.createPool({
  host: 'localhost',
  user: 'root',
  password: 'manager',
  port: 3306,
  database: 'QuizApp',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

module.exports = {
  execute: (query, params, callback) => {
    pool.execute(query, params, (err, results) => {
      callback(err, results)
    })
  }
}
