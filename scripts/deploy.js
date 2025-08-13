const hre = require("hardhat");

async function main() {
  console.log("Deploying the Election contract...");

  const Election = await hre.ethers.getContractFactory("Election");
  const election = await Election.deploy();

  // In ethers v6:
  await election.waitForDeployment();

  console.log("Election contract deployed to:", await election.getAddress());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error deploying contract:", error);
    process.exit(1);
  });
