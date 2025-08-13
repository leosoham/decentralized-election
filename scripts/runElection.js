const hre = require("hardhat");

async function main() {
  const [owner, voter1, voter2, voter3] = await hre.ethers.getSigners();

  console.log("Owner:", owner.address);
  console.log("Voter1:", voter1.address);
  console.log("Voter2:", voter2.address);
  console.log("Voter3:", voter3.address);

  // Deploy Election
  const Election = await hre.ethers.getContractFactory("Election", owner);
  const election = await Election.deploy();
  await election.waitForDeployment();
  const electionAddress = await election.getAddress();
  console.log("Election deployed at:", electionAddress);

  // Add two candidates (owner-only)
  await (await election.addCandidate("Alice", voter1.address)).wait();
  await (await election.addCandidate("Bob", voter2.address)).wait();
  console.log("Added candidates: Alice (id=1), Bob (id=2)");

  // Three voters cast votes
  await (await election.connect(voter1).vote(1)).wait(); // Voter1 -> Alice
  await (await election.connect(voter2).vote(2)).wait(); // Voter2 -> Bob
  await (await election.connect(voter3).vote(1)).wait(); // Voter3 -> Alice
  console.log("Votes cast: voter1->1, voter2->2, voter3->1");

  // Output winner
  const [winnerId, winnerName, winnerVotes] = await election.getWinner();
  console.log(
    `Winner -> id: ${Number(winnerId)}, name: ${winnerName}, votes: ${Number(
      winnerVotes
    )}`
  );
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });


