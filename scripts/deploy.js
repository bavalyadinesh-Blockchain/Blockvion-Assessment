const hre = require("hardhat");

async function main() {
  console.log("Deploying TestToken contract...\n");

  // Get contract factory
  const TestToken = await hre.ethers.getContractFactory("TestToken");

  // Deploy contract
  const testToken = await TestToken.deploy();

  // Wait for deployment
  await testToken.waitForDeployment();

  // Get deployed contract address
  const contractAddress = await testToken.getAddress();

  console.log("=====================================");
  console.log("✅ TestToken deployed successfully!");
  console.log("=====================================");
  console.log(`Contract Address : ${contractAddress}`);
  console.log(`Network          : ${hre.network.name}`);
  console.log("=====================================");
}

main().catch((error) => {
  console.error("Deployment failed:");
  console.error(error);
  process.exitCode = 1;
});