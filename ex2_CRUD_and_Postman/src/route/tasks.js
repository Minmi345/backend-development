import express from 'express'

export const router = express.Router()

router.get('/tasks', (req, res) => {
  res.json([]) // Return an empty array for now
})

