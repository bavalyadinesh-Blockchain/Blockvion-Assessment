const { ethers } = require("ethers");
const { contract } = require("../config/contract");

/**
 * @desc Mint Tokens
 * @route POST /api/token/mint
 */
const mintTokens = async (req, res, next) => {
    try {
        const { to, amount } = req.body;

        if (!to || !ethers.isAddress(to)) {
            return res.status(400).json({
                message: "Invalid recipient address"
            });
        }

        if (!amount || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const tx = await contract.mint(
            to,
            ethers.parseUnits(amount.toString(), 18)
        );

        await tx.wait();

        res.status(200).json({
            message: "Tokens minted successfully",
            transactionHash: tx.hash
        });

    } catch (error) {
        next(error);
    }
};

/**
 * @desc Burn Tokens
 * @route POST /api/token/burn
 */
const burnTokens = async (req, res, next) => {

    try {

        const { amount } = req.body;

        if (!amount || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const tx = await contract.burn(
            ethers.parseUnits(amount.toString(), 18)
        );

        await tx.wait();

        res.status(200).json({
            message: "Tokens burned successfully",
            transactionHash: tx.hash
        });

    } catch (error) {
        next(error);
    }

};

/**
 * @desc Get Balance
 * @route GET /api/token/balance/:address
 */
const getBalance = async (req, res, next) => {

    try {

        const { address } = req.params;

        if (!ethers.isAddress(address)) {
            return res.status(400).json({
                message: "Invalid wallet address"
            });
        }

        const balance = await contract.balanceOf(address);

        res.status(200).json({
            balance: ethers.formatUnits(balance, 18)
        });

    } catch (error) {
        next(error);
    }

};

module.exports = {
    mintTokens,
    burnTokens,
    getBalance
};