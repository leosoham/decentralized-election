const hre = require("hardhat");

async function main() {
  if (!process.env.SEPOLIA_RPC_URL || !process.env.PRIVATE_KEY) {
    throw new Error("Missing SEPOLIA_RPC_URL or PRIVATE_KEY in .env");
  }

  console.log("Deploying Election to Sepolia...");
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Election = await hre.ethers.getContractFactory("Election");
  const election = await Election.deploy();
  await election.waitForDeployment();
  const address = await election.getAddress();
  console.log("Election deployed to:", address);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});


