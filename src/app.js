import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express()
/* This is a middleware setup for an Express app ,  Each app.use() registers a that runs on every request in order it written   */

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({ limit: '16kb' }))
app.use(express.urlencoded({ extended: true, limit: "16kb" }))
app.use(express.static('public'))
app.use(cookieParser())

export { app }
