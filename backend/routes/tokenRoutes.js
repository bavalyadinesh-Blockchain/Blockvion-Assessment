const express = require("express");
const router = express.Router();

const {
    mintTokens,
    burnTokens,
    getBalance
} = require("../controllers/tokenController");

router.post("/mint", mintTokens);

router.post("/burn", burnTokens);

router.get("/balance/:address", getBalance);

module.exports = router;