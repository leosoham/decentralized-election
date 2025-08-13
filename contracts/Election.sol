// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Election {
    struct Candidate {
        uint id;
        string name;
        uint voteCount;
        address wallet;
    }

    struct Voter {
        bool hasVoted;
        uint vote;
    }

    address public owner;
    uint public candidatesCount;
    mapping(uint => Candidate) public candidates;
    mapping(address => Voter) public voters;

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can do this");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function addCandidate(string memory _name, address _wallet) public onlyOwner {
        candidatesCount++;
        candidates[candidatesCount] = Candidate(candidatesCount, _name, 0, _wallet);
    }

    function vote(uint _candidateId) public {
        require(!voters[msg.sender].hasVoted, "You have already voted");
        require(_candidateId > 0 && _candidateId <= candidatesCount, "Invalid candidate");

        voters[msg.sender].hasVoted = true;
        voters[msg.sender].vote = _candidateId;

        candidates[_candidateId].voteCount++;
    }

    function getCandidate(uint _candidateId) public view returns (uint, string memory, uint, address) {
        Candidate memory c = candidates[_candidateId];
        return (c.id, c.name, c.voteCount, c.wallet);
    }

    // 🏆 New function to get the winner
    function getWinner() public view returns (uint, string memory, uint) {
        uint winningVoteCount = 0;
        uint winningCandidateId = 0;

        for (uint i = 1; i <= candidatesCount; i++) {
            if (candidates[i].voteCount > winningVoteCount) {
                winningVoteCount = candidates[i].voteCount;
                winningCandidateId = i;
            }
        }

        Candidate memory winner = candidates[winningCandidateId];
        return (winner.id, winner.name, winner.voteCount);
    }
}