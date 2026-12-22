require('dotenv').config()
const http = require('http')
const app = require('./app')
const connectDB = require('./config/db')
const { initSocket } = require('./config/socket')
const { applyGhostRules } = require('./utils/ghostRules')

const port = process.env.PORT || 5000
const server = http.createServer(app)
initSocket(server)

connectDB().then(() => {
  server.listen(port, () => console.log(`Jobdad API listening on ${port}`))
  applyGhostRules().catch((error) => console.error('Ghost rules failed', error))
  setInterval(() => applyGhostRules().catch((error) => console.error('Ghost rules failed', error)), 60 * 60 * 1000)
}).catch((error) => {
  console.error('Database connection failed', error)
  process.exit(1)
})
