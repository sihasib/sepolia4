# Sample Hardhat Project
Project is for crowdfunding ,where i used struct to store diffrent types of data and used mapping to store those data.I have also practise some require and modifier for internal checking and security.I deployed the contract in sepolia test net in combination of infura+metamask

Try running some of the following tasks:

```shell
npm init -y
npm install hardhat@hh2 
npx hardhat init
npm install dotenv
npx hatrdhat compile
npx hardhat run scripts/deploy.js --network sepolia
npx hardhat run scripts/interact.js --network sepolia
npx hardhat test

```


after running interact.js,result :
Creating campaign...
Campaign created
Contribution done
Result(7) [
  '0xaa6EdfdbD72AA02cc2360aFaECFC8698234fb931',
  'Funding for flood affected people',
  'To help people who lost their everything because of flood',
  100n,
  1000100000000000000n,
  1781419668n,
  false
]

after testing:

done only few test

crowdfunding
    ✔ Should deploy correctly
    ✔ campaign should be created with valid input (74ms)
    ✔ should contribute ether to campaign
    ✔ contribution fails with 0 ether
    1) Events are emitted correctly


  4 passing (1s)
  1 failing
