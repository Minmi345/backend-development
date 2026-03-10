import express from 'express'
import http from 'http'

export const router = express.Router()

router.get("/api/v1/tasks", (req, res) => {
  const json = [
  {
    "id": 1,
    "title": "Task 1",
    "completed": false
  },
  {
    "id": 2,
    "title": "Task 2",
    "completed": false
  },
  {
    "id": 3,
    "title": "Task 3",
    "completed": true
  }
]

  res.json(json)
})

router.get("/cute", (req, res) => {
  res.send("Waaaaaa")
})

router.get('/hello', (req, res) => {
  res.send('Hello Worlddd!')
})

router.get('/api/hello', (req, res) => {
  const json = {
    "message": "Hello World!",
    "date": new Date()
  }
  res.json(json)
})

router.get('/500', (req, res, next) => {
  const err = new Error(http.STATUS_CODES[500] || 'Internal Server Error')
  err.status = 500
  next(err) // Pass the error to the error handler
})
