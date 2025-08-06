const express = require('express')
const db = require('../db')

const router = express.Router()

router.get('/', (request, response) => {
  const statement = `SELECT * FROM Batch`
  db.execute(statement,[], (error, data) => {
    if (error) {
      return response.status(500).send({ error: 'Database error' })
    }
    response.send(data)
  })
})


module.exports = router