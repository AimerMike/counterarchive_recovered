# CounterArchive Fuji Remix Fast Deploy

1. Open Remix.
2. Create contracts/CounterArchiveFuji.sol.
3. Paste the contract code.
4. Solidity Compiler: 0.8.24 or latest 0.8.x.
5. Compile CounterArchiveFuji.sol.
6. MetaMask: switch to Avalanche Fuji C-Chain.
   Chain ID: 43113
   RPC: https://api.avax-test.network/ext/bc/C/rpc
   Currency: AVAX
7. Remix Deploy & Run: Environment = Injected Provider - MetaMask.
8. Select contract CounterArchiveFuji.
9. Deploy.
10. Test:
   selfVerify(0x1111111111111111111111111111111111111111111111111111111111111111, 2)
   canBrowsePublic(yourAddress)
   registerCaseProof(0x2222222222222222222222222222222222222222222222222222222222222222, "ipfs://demo-or-local-json", 3, true)
   caseProofs(1)
