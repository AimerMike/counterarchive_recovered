// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract CounterArchiveFuji {
    enum Role {
        None,
        Viewer,
        Contributor,
        Creator,
        Maintainer,
        Admin
    }

    enum Category {
        Other,
        CreditTheft,
        ManufacturedLies,
        MisogynyCrimes
    }

    struct UserProfile {
        Role role;
        bool identityVerified;
        uint256 paidUntil;
        bytes32 identityHash;
    }

    struct CaseProof {
        uint256 id;
        Category category;
        bytes32 sourceHash;
        bytes32 previousHash;
        string metadataURI;
        address contributor;
        uint256 timestamp;
        bool desensitizedPublic;
    }

    address public admin;
    uint256 public nextCaseId = 1;
    mapping(address => UserProfile) public users;
    mapping(uint256 => CaseProof) public caseProofs;

    event UserVerified(address indexed user, bytes32 identityHash, Role role);
    event RoleChanged(address indexed user, Role role);
    event CreatorPaid(address indexed user, uint256 paidUntil);
    event CaseProofRegistered(uint256 indexed id, Category indexed category, bytes32 sourceHash, bytes32 previousHash, address indexed contributor, string metadataURI);

    modifier onlyAdmin() {
        require(msg.sender == admin, "ADMIN_ONLY");
        _;
    }

    modifier onlyVerified() {
        require(users[msg.sender].identityVerified, "IDENTITY_REQUIRED");
        _;
    }

    constructor() {
        admin = msg.sender;
        users[msg.sender] = UserProfile({
            role: Role.Admin,
            identityVerified: true,
            paidUntil: type(uint256).max,
            identityHash: keccak256(abi.encodePacked(msg.sender, block.chainid, "counterarchive-admin"))
        });
        emit UserVerified(msg.sender, users[msg.sender].identityHash, Role.Admin);
    }

    function selfVerify(bytes32 identityHash, Role requestedRole) external {
        require(requestedRole == Role.Viewer || requestedRole == Role.Contributor, "SELF_VERIFY_VIEWER_OR_CONTRIBUTOR_ONLY");
        users[msg.sender].identityVerified = true;
        users[msg.sender].identityHash = identityHash;
        users[msg.sender].role = requestedRole;
        emit UserVerified(msg.sender, identityHash, requestedRole);
    }

    function setRole(address user, Role role) external onlyAdmin {
        require(users[user].identityVerified, "VERIFY_FIRST");
        users[user].role = role;
        emit RoleChanged(user, role);
    }

    function markCreatorPaid(address user, uint256 paidUntil) external onlyAdmin {
        require(users[user].identityVerified, "VERIFY_FIRST");
        users[user].role = Role.Creator;
        users[user].paidUntil = paidUntil;
        emit CreatorPaid(user, paidUntil);
    }

    function canBrowsePublic(address user) public view returns (bool) {
        return users[user].identityVerified && users[user].role >= Role.Viewer;
    }

    function canContribute(address user) public view returns (bool) {
        return users[user].identityVerified && users[user].role >= Role.Contributor;
    }

    function canUseCreatorTools(address user) public view returns (bool) {
        UserProfile memory profile = users[user];
        return profile.identityVerified && (profile.role >= Role.Maintainer || (profile.role == Role.Creator && profile.paidUntil >= block.timestamp));
    }

    function canModerate(address user) public view returns (bool) {
        return users[user].identityVerified && users[user].role >= Role.Maintainer;
    }

    function registerCaseProof(bytes32 sourceHash, string calldata metadataURI, Category category, bool desensitizedPublic) external onlyVerified returns (uint256 id) {
        require(canContribute(msg.sender), "CONTRIBUTOR_REQUIRED");
        require(sourceHash != bytes32(0), "SOURCE_HASH_REQUIRED");
        require(category == Category.CreditTheft || category == Category.ManufacturedLies || category == Category.MisogynyCrimes || category == Category.Other, "BAD_CATEGORY");

        id = nextCaseId++;
        bytes32 previousHash = id == 1 ? bytes32(0) : caseProofs[id - 1].sourceHash;

        caseProofs[id] = CaseProof({
            id: id,
            category: category,
            sourceHash: sourceHash,
            previousHash: previousHash,
            metadataURI: metadataURI,
            contributor: msg.sender,
            timestamp: block.timestamp,
            desensitizedPublic: desensitizedPublic
        });

        emit CaseProofRegistered(id, category, sourceHash, previousHash, msg.sender, metadataURI);
    }
}
