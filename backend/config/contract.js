require("dotenv").config();

const { ethers } = require("ethers");

// Import ABI
const contractJson = require("../abi/TestToken.json");

// Read environment variables
const RPC_URL = process.env.RPC_URL;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;

// Create provider
const provider = new ethers.JsonRpcProvider(RPC_URL);

// Create wallet (owner account)
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// Create contract instance
const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    contractJson.abi,
    wallet
);

module.exports = {
    provider,
    wallet,
    contract
};