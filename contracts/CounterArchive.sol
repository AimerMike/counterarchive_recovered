// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title CounterArchive
 * @notice Tamper-evident proof layer for the Counter-Archive database
 * @dev Stores hashes, CIDs, and action metadata only - no raw text on-chain
 * 
 * This contract is the on-chain proof layer for a woman-harming structure database.
 * It does NOT store actual story content. It stores:
 * - Content hashes (SHA-256)
 * - IPFS CIDs for decentralized storage references
 * - Creator wallet addresses
 * - Timestamps
 * - Action type metadata
 * - Hash chains for tamper-evidence
 */
contract CounterArchive {
    // ============ Structs ============
    
    struct StoryRecord {
        bytes32 contentHash;      // SHA-256 hash of raw_source_text
        string ipfsCid;           // IPFS CID for exported package
        address creator;          // Creator wallet address
        uint256 timestamp;        // Block timestamp
        bytes32 previousHash;     // Previous version hash (for chain)
        uint256 versionNumber;    // Version number (starts at 1)
        bool exists;              // Record existence flag
    }
    
    struct ActionLog {
        bytes32 storyId;          // Reference to story
        ActionType actionType;    // Type of action
        address actor;            // Who performed the action
        uint256 timestamp;        // When it happened
        bytes32 actionHash;       // Hash of action metadata
    }
    
    enum ActionType {
        StoryCreated,
        VersionCreated,
        GenerationRun,
        Downloaded,
        AccessGranted,
        AccessRevoked,
        AnalysisGenerated
    }
    
    // ============ State ============
    
    mapping(bytes32 => StoryRecord) public stories;
    mapping(bytes32 => ActionLog[]) public storyLogs;
    mapping(address => bytes32[]) public creatorStories;
    
    bytes32[] public allStoryIds;
    uint256 public totalStories;
    uint256 public totalActions;
    
    // ============ Events ============
    
    event StoryRegistered(
        bytes32 indexed storyId,
        bytes32 contentHash,
        string ipfsCid,
        address indexed creator,
        uint256 timestamp
    );
    
    event VersionRegistered(
        bytes32 indexed storyId,
        bytes32 newContentHash,
        bytes32 previousHash,
        uint256 versionNumber,
        uint256 timestamp
    );
    
    event GenerationRegistered(
        bytes32 indexed storyId,
        bytes32 generationHash,
        address indexed creator,
        uint256 timestamp
    );
    
    event DownloadLogged(
        bytes32 indexed storyId,
        address indexed downloader,
        uint256 timestamp
    );
    
    event AccessGranted(
        bytes32 indexed storyId,
        address indexed grantee,
        address indexed grantor,
        uint256 timestamp
    );
    
    event AccessRevoked(
        bytes32 indexed storyId,
        address indexed revokee,
        address indexed revoker,
        uint256 timestamp
    );
    
    event AnalysisRegistered(
        bytes32 indexed storyId,
        bytes32 analysisHash,
        uint256 timestamp
    );
    
    // ============ Modifiers ============
    
    modifier storyExists(bytes32 _storyId) {
        require(stories[_storyId].exists, "Story does not exist");
        _;
    }
    
    modifier onlyCreator(bytes32 _storyId) {
        require(stories[_storyId].creator == msg.sender, "Not the creator");
        _;
    }
    
    // ============ Core Functions ============
    
    /**
     * @notice Register a new story hash
     * @param _storyId Unique identifier for the story
     * @param _contentHash SHA-256 hash of raw_source_text
     * @param _ipfsCid IPFS CID for the exported package
     */
    function registerStoryHash(
        bytes32 _storyId,
        bytes32 _contentHash,
        string calldata _ipfsCid
    ) external {
        require(!stories[_storyId].exists, "Story already registered");
        require(_contentHash != bytes32(0), "Invalid content hash");
        
        stories[_storyId] = StoryRecord({
            contentHash: _contentHash,
            ipfsCid: _ipfsCid,
            creator: msg.sender,
            timestamp: block.timestamp,
            previousHash: bytes32(0),
            versionNumber: 1,
            exists: true
        });
        
        allStoryIds.push(_storyId);
        creatorStories[msg.sender].push(_storyId);
        totalStories++;
        
        _logAction(_storyId, ActionType.StoryCreated, _contentHash);
        
        emit StoryRegistered(
            _storyId,
            _contentHash,
            _ipfsCid,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @notice Register a new version of a story
     * @dev Creates a new version without overwriting the original
     * @param _storyId Story identifier
     * @param _newContentHash Hash of the new version
     * @param _newIpfsCid New IPFS CID
     */
    function registerVersionHash(
        bytes32 _storyId,
        bytes32 _newContentHash,
        string calldata _newIpfsCid
    ) external storyExists(_storyId) onlyCreator(_storyId) {
        StoryRecord storage story = stories[_storyId];
        
        bytes32 previousHash = story.contentHash;
        uint256 newVersion = story.versionNumber + 1;
        
        story.contentHash = _newContentHash;
        story.ipfsCid = _newIpfsCid;
        story.previousHash = previousHash;
        story.versionNumber = newVersion;
        story.timestamp = block.timestamp;
        
        _logAction(_storyId, ActionType.VersionCreated, _newContentHash);
        
        emit VersionRegistered(
            _storyId,
            _newContentHash,
            previousHash,
            newVersion,
            block.timestamp
        );
    }
    
    /**
     * @notice Log a generation run (counter-narrative generation)
     * @param _storyId Source story identifier
     * @param _generationHash Hash of the generated content
     */
    function registerGenerationHash(
        bytes32 _storyId,
        bytes32 _generationHash
    ) external storyExists(_storyId) {
        _logAction(_storyId, ActionType.GenerationRun, _generationHash);
        
        emit GenerationRegistered(
            _storyId,
            _generationHash,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @notice Log a download event
     * @param _storyId Story identifier
     */
    function registerDownloadLog(
        bytes32 _storyId
    ) external storyExists(_storyId) {
        _logAction(_storyId, ActionType.Downloaded, bytes32(0));
        
        emit DownloadLogged(
            _storyId,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @notice Log an access grant
     * @param _storyId Story identifier
     * @param _grantee Address being granted access
     */
    function grantAccessLog(
        bytes32 _storyId,
        address _grantee
    ) external storyExists(_storyId) onlyCreator(_storyId) {
        _logAction(_storyId, ActionType.AccessGranted, bytes32(uint256(uint160(_grantee))));
        
        emit AccessGranted(
            _storyId,
            _grantee,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @notice Log an access revocation
     * @param _storyId Story identifier
     * @param _revokee Address having access revoked
     */
    function revokeAccessLog(
        bytes32 _storyId,
        address _revokee
    ) external storyExists(_storyId) onlyCreator(_storyId) {
        _logAction(_storyId, ActionType.AccessRevoked, bytes32(uint256(uint160(_revokee))));
        
        emit AccessRevoked(
            _storyId,
            _revokee,
            msg.sender,
            block.timestamp
        );
    }
    
    /**
     * @notice Log an analysis generation
     * @param _storyId Story identifier
     * @param _analysisHash Hash of the analysis
     */
    function registerAnalysisHash(
        bytes32 _storyId,
        bytes32 _analysisHash
    ) external storyExists(_storyId) {
        _logAction(_storyId, ActionType.AnalysisGenerated, _analysisHash);
        
        emit AnalysisRegistered(
            _storyId,
            _analysisHash,
            block.timestamp
        );
    }
    
    // ============ View Functions ============
    
    /**
     * @notice Get story details
     * @param _storyId Story identifier
     */
    function getStory(bytes32 _storyId) 
        external 
        view 
        returns (
            bytes32 contentHash,
            string memory ipfsCid,
            address creator,
            uint256 timestamp,
            bytes32 previousHash,
            uint256 versionNumber
        ) 
    {
        StoryRecord storage story = stories[_storyId];
        require(story.exists, "Story does not exist");
        
        return (
            story.contentHash,
            story.ipfsCid,
            story.creator,
            story.timestamp,
            story.previousHash,
            story.versionNumber
        );
    }
    
    /**
     * @notice Get action log count for a story
     * @param _storyId Story identifier
     */
    function getStoryLogCount(bytes32 _storyId) external view returns (uint256) {
        return storyLogs[_storyId].length;
    }
    
    /**
     * @notice Get action log at index
     * @param _storyId Story identifier
     * @param _index Log index
     */
    function getStoryLog(bytes32 _storyId, uint256 _index) 
        external 
        view 
        returns (
            ActionType actionType,
            address actor,
            uint256 timestamp,
            bytes32 actionHash
        ) 
    {
        require(_index < storyLogs[_storyId].length, "Index out of bounds");
        ActionLog storage log = storyLogs[_storyId][_index];
        
        return (log.actionType, log.actor, log.timestamp, log.actionHash);
    }
    
    /**
     * @notice Get all story IDs by creator
     * @param _creator Creator address
     */
    function getCreatorStories(address _creator) external view returns (bytes32[] memory) {
        return creatorStories[_creator];
    }
    
    /**
     * @notice Verify a content hash matches what's on-chain
     * @param _storyId Story identifier
     * @param _contentHash Hash to verify
     */
    function verifyContentHash(bytes32 _storyId, bytes32 _contentHash) 
        external 
        view 
        storyExists(_storyId)
        returns (bool) 
    {
        return stories[_storyId].contentHash == _contentHash;
    }
    
    // ============ Internal Functions ============
    
    function _logAction(
        bytes32 _storyId,
        ActionType _actionType,
        bytes32 _actionHash
    ) internal {
        storyLogs[_storyId].push(ActionLog({
            storyId: _storyId,
            actionType: _actionType,
            actor: msg.sender,
            timestamp: block.timestamp,
            actionHash: _actionHash
        }));
        
        totalActions++;
    }
}
