const express = require ("express.router")
const router = express.Router()

const testController = require("../controllers/testController")

router.get("/", testController.testConnection)

module.exports= router 