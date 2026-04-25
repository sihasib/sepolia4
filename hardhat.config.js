
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

const sepolia_url = process.env.SEPOLIA_URL;
const private_key = process.env.PRIVATE_KEY;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks:{
    sepolia:{
      url:sepolia_url,
      accounts:[private_key]
    }
  }
};
