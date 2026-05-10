# Deploy CounterArchiveFuji to AVAX Fuji with Remix

Use Remix for the AVAX Fuji Solidity contract only. Remix is EVM-focused and is appropriate for Avalanche C-Chain / Fuji tests.

## Steps

1. Open https://remix.ethereum.org
2. Create `CounterArchiveFuji.sol` and paste `contracts/CounterArchiveFuji.sol`.
3. Solidity compiler: `0.8.24` or compatible `0.8.x`.
4. Compile.
5. In MetaMask, add/switch to Avalanche Fuji testnet.
   - Chain ID: `43113`
   - Native token: `AVAX`
6. Get Fuji test AVAX from a faucet.
7. Remix → Deploy & Run Transactions → Environment: `Injected Provider - MetaMask`.
8. Confirm wallet is on Fuji.
9. Deploy `CounterArchiveFuji`.
10. After deploy, test:
    - `selfVerify(identityHash, 3)` where Role.Contributor = 3
    - `registerCaseProof(sourceHash, metadataURI, 2, true)` where Category.MisogynyCrimes = 2
    - `canBrowsePublic(address)`
    - `canUseCreatorTools(address)`

## Role enum

- 0 None
- 1 PublicViewer
- 2 VerifiedViewer
- 3 Contributor
- 4 PaidCreator
- 5 Maintainer
- 6 Admin

## Category enum

- 0 CreditTheft
- 1 ManufacturedLies
- 2 MisogynyCrimes
- 3 Other

## Important

Do not paste private keys into Remix files.
Do not put raw source text on-chain.
Only hashes and metadata URIs should be registered.
