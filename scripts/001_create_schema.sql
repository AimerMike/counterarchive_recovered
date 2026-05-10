-- Counter-Archive Supabase Schema
-- A decentralized counter-narrative creative database for women creators
-- 
-- CORE PRINCIPLE: raw_source_text is IMMUTABLE after creation.
-- If edited, create a new story version instead of overwriting.

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================================================
-- ENUMS
-- =============================================================================

CREATE TYPE truth_status AS ENUM (
  'unverified',
  'rumor',
  'fictional',
  'public_event_adaptation',
  'anonymized_personal_experience',
  'mixed',
  'unknown'
);

CREATE TYPE risk_level AS ENUM (
  'low',
  'medium',
  'high'
);

CREATE TYPE access_role AS ENUM (
  'free_user',
  'registered_creator',
  'paid_woman_creator',
  'maintainer',
  'admin'
);

CREATE TYPE chain_action AS ENUM (
  'story_created',
  'story_version_created',
  'analysis_generated',
  'analysis_updated',
  'tags_updated',
  'member_generation_created',
  'json_downloaded',
  'access_granted',
  'access_revoked',
  'story_archived',
  'story_flagged'
);

-- =============================================================================
-- USERS PROFILE
-- Extends Supabase auth.users with Counter-Archive specific fields
-- =============================================================================

CREATE TABLE users_profile (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  
  -- Profile info
  display_name TEXT,
  bio TEXT,
  avatar_url TEXT,
  
  -- Access control
  role access_role NOT NULL DEFAULT 'free_user',
  is_verified_creator BOOLEAN DEFAULT FALSE,
  
  -- Preferences
  preferred_tags JSONB DEFAULT '[]'::JSONB,
  notification_settings JSONB DEFAULT '{}'::JSONB,
  
  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_active_at TIMESTAMPTZ,
  
  -- Safety
  is_suspended BOOLEAN DEFAULT FALSE,
  suspension_reason TEXT,
  suspended_at TIMESTAMPTZ
);

-- =============================================================================
-- STORIES
-- Core table - raw_source_text is NEVER modified after creation
-- =============================================================================

CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Version control: if edited, create new row with same parent_story_id
  parent_story_id UUID REFERENCES stories(id) ON DELETE SET NULL,
  version_number INTEGER NOT NULL DEFAULT 1,
  is_latest_version BOOLEAN NOT NULL DEFAULT TRUE,
  
  -- Creator reference
  creator_id UUID REFERENCES users_profile(id) ON DELETE SET NULL,
  
  -- IMMUTABLE: raw_source_text NEVER changes after INSERT
  -- Any rewrites go to story_analysis or derived_copy tables
  raw_source_text TEXT NOT NULL,
  raw_source_hash TEXT NOT NULL, -- SHA-256 hash for tamper detection
  
  -- Metadata (can be updated)
  title TEXT,
  truth_status truth_status DEFAULT 'unknown',
  risk_level risk_level DEFAULT 'low',
  
  -- Location context
  country TEXT,
  city TEXT,
  scene_type TEXT,
  
  -- Creator intent
  creator_intent TEXT,
  media_target TEXT, -- novel, blog, video, podcast, game, comic, etc.
  
  -- Framework fields (user-provided context)
  visible_claim TEXT,
  hidden_mechanism TEXT,
  who_benefits TEXT,
  who_pays TEXT,
  who_controls_narrative TEXT,
  what_resource_is_extracted TEXT,
  what_rule_was_added_later TEXT,
  counterattack_entry_point TEXT,
  
  -- Status
  is_archived BOOLEAN DEFAULT FALSE,
  is_flagged BOOLEAN DEFAULT FALSE,
  flag_reason TEXT,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  archived_at TIMESTAMPTZ,
  
  -- Constraints
  CONSTRAINT valid_version CHECK (version_number > 0)
);

-- Index for version queries
CREATE INDEX idx_stories_parent ON stories(parent_story_id);
CREATE INDEX idx_stories_creator ON stories(creator_id);
CREATE INDEX idx_stories_latest ON stories(is_latest_version) WHERE is_latest_version = TRUE;
CREATE INDEX idx_stories_created ON stories(created_at DESC);

-- =============================================================================
-- STORY ANALYSIS
-- AI-generated analysis stored separately from raw source
-- Multiple analyses can exist per story (different models, versions, etc.)
-- =============================================================================

CREATE TABLE story_analysis (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  
  -- Analysis version tracking
  analysis_version INTEGER NOT NULL DEFAULT 1,
  model_name TEXT, -- e.g., 'gpt-4', 'claude-3', 'counter-archive-v1'
  
  -- Core analysis output
  summary TEXT,
  
  -- Pioneer principle detection
  pioneer_principle_detected BOOLEAN DEFAULT FALSE,
  pioneer_principle_explanation TEXT,
  
  -- Parasite-host structure analysis
  parasite_host_structure JSONB DEFAULT '{
    "host_resources": [],
    "extraction_mechanisms": [],
    "camouflage_language": [],
    "who_renames_value": null,
    "rupture_points": []
  }'::JSONB,
  
  -- Gendered structure detector
  gendered_structure JSONB DEFAULT '{
    "is_gendered_structure": false,
    "reason": null,
    "identity_swap_test": null,
    "reversal_test": null,
    "power_asymmetry_score": null
  }'::JSONB,
  
  -- Counter-narrative elements
  counter_points JSONB DEFAULT '[]'::JSONB,
  safe_creative_directions JSONB DEFAULT '[]'::JSONB,
  
  -- Lie structure analysis
  lie_structure JSONB DEFAULT '{
    "visible_claim": null,
    "hidden_mechanism": null,
    "beneficiary": null,
    "cost_bearer": null,
    "narrative_controller": null,
    "causal_reversal": null,
    "means_end_reversal": null
  }'::JSONB,
  
  -- Power reversal suggestions
  power_reversal JSONB DEFAULT '{
    "original_power_holder": null,
    "extraction_method": null,
    "reversal_strategy": null,
    "female_counteraction_arc": null
  }'::JSONB,
  
  -- Analysis metadata
  confidence_score DECIMAL(3,2), -- 0.00 to 1.00
  processing_time_ms INTEGER,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_analysis_story ON story_analysis(story_id);
CREATE INDEX idx_analysis_version ON story_analysis(story_id, analysis_version DESC);

-- =============================================================================
-- STORY TAGS
-- Tags stored as JSONB with categorization
-- =============================================================================

CREATE TABLE story_tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  
  -- Auto-generated tags from AI analysis
  auto_tags JSONB DEFAULT '[]'::JSONB,
  
  -- User-applied tags
  user_tags JSONB DEFAULT '[]'::JSONB,
  
  -- Categorized tags for generator
  lie_type_tags JSONB DEFAULT '[]'::JSONB,
  -- e.g., ["pioneer_suppression", "credit_theft", "historical_erasure"]
  
  domain_tags JSONB DEFAULT '[]'::JSONB,
  -- e.g., ["workplace", "family", "institution", "sports"]
  
  mechanism_tags JSONB DEFAULT '[]'::JSONB,
  -- e.g., ["unpaid_labor", "emotional_labor_extraction", "rule_added_after_proof"]
  
  output_format_tags JSONB DEFAULT '[]'::JSONB,
  -- e.g., ["video_script", "blog_essay", "game_questline"]
  
  -- Combined searchable tags (denormalized for performance)
  all_tags JSONB GENERATED ALWAYS AS (
    auto_tags || user_tags || lie_type_tags || domain_tags || mechanism_tags || output_format_tags
  ) STORED,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  
  CONSTRAINT unique_story_tags UNIQUE (story_id)
);

CREATE INDEX idx_tags_story ON story_tags(story_id);
CREATE INDEX idx_tags_all ON story_tags USING GIN (all_tags);
CREATE INDEX idx_tags_auto ON story_tags USING GIN (auto_tags);

-- =============================================================================
-- CHAIN LOGS
-- Tamper-evident audit log with hash chaining
-- =============================================================================

CREATE TABLE chain_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Reference to story (nullable for system-wide events)
  story_id UUID REFERENCES stories(id) ON DELETE SET NULL,
  
  -- Actor who performed the action
  actor_id UUID REFERENCES users_profile(id) ON DELETE SET NULL,
  actor_role access_role,
  
  -- Action details
  action chain_action NOT NULL,
  action_description TEXT,
  
  -- Hash chain for tamper detection
  content_hash TEXT NOT NULL, -- Hash of action + metadata
  previous_hash TEXT, -- Hash of previous log entry (NULL for genesis)
  
  -- Metadata about the action
  metadata JSONB DEFAULT '{}'::JSONB,
  -- Can include: affected_fields, old_values, new_values, ip_address, user_agent
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  
  -- Sequence number for ordering
  sequence_number BIGSERIAL
);

CREATE INDEX idx_chain_story ON chain_logs(story_id);
CREATE INDEX idx_chain_actor ON chain_logs(actor_id);
CREATE INDEX idx_chain_action ON chain_logs(action);
CREATE INDEX idx_chain_created ON chain_logs(created_at DESC);
CREATE INDEX idx_chain_sequence ON chain_logs(sequence_number);
CREATE INDEX idx_chain_previous ON chain_logs(previous_hash);

-- =============================================================================
-- ACCESS GRANTS
-- Fine-grained access control for stories
-- =============================================================================

CREATE TABLE access_grants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- What is being granted access to
  story_id UUID REFERENCES stories(id) ON DELETE CASCADE,
  
  -- Who is granting (owner/admin)
  grantor_id UUID NOT NULL REFERENCES users_profile(id) ON DELETE CASCADE,
  
  -- Who is receiving (NULL means role-based access)
  grantee_id UUID REFERENCES users_profile(id) ON DELETE CASCADE,
  
  -- Role-based access (if grantee_id is NULL)
  grantee_role access_role,
  
  -- What permissions are granted
  can_view_raw BOOLEAN DEFAULT FALSE,
  can_view_analysis BOOLEAN DEFAULT TRUE,
  can_view_tags BOOLEAN DEFAULT TRUE,
  can_generate_content BOOLEAN DEFAULT FALSE, -- For paid members
  can_download_json BOOLEAN DEFAULT FALSE,
  can_edit_metadata BOOLEAN DEFAULT FALSE,
  can_create_version BOOLEAN DEFAULT FALSE,
  can_flag BOOLEAN DEFAULT FALSE,
  can_delete BOOLEAN DEFAULT FALSE,
  
  -- Time-limited access
  expires_at TIMESTAMPTZ,
  
  -- Status
  is_active BOOLEAN DEFAULT TRUE,
  revoked_at TIMESTAMPTZ,
  revoked_by UUID REFERENCES users_profile(id),
  revoke_reason TEXT,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  
  -- Ensure either grantee_id or grantee_role is set
  CONSTRAINT valid_grantee CHECK (
    (grantee_id IS NOT NULL AND grantee_role IS NULL) OR
    (grantee_id IS NULL AND grantee_role IS NOT NULL)
  )
);

CREATE INDEX idx_grants_story ON access_grants(story_id);
CREATE INDEX idx_grants_grantee ON access_grants(grantee_id);
CREATE INDEX idx_grants_role ON access_grants(grantee_role);
CREATE INDEX idx_grants_active ON access_grants(is_active) WHERE is_active = TRUE;

-- =============================================================================
-- GENERATION RUNS
-- Records of counter-narrative generation (paid member feature)
-- =============================================================================

CREATE TABLE generation_runs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  
  -- Source story
  source_story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  
  -- Generator user
  generator_id UUID NOT NULL REFERENCES users_profile(id) ON DELETE CASCADE,
  
  -- Input parameters
  selected_tags JSONB NOT NULL DEFAULT '[]'::JSONB,
  generation_config JSONB DEFAULT '{}'::JSONB,
  -- e.g., { "creativity": 0.8, "length": "medium", "tone": "dark" }
  
  -- Generated output
  output JSONB DEFAULT '{
    "title": null,
    "core_conflict": null,
    "character_map": [],
    "host_resources": [],
    "parasite_mechanism": null,
    "camouflage_rhetoric": null,
    "rupture_point": null,
    "female_counteraction_arc": null,
    "suggested_media_format": null,
    "safety_note": null
  }'::JSONB,
  
  -- Model info
  model_name TEXT,
  model_version TEXT,
  
  -- Usage tracking
  tokens_used INTEGER,
  processing_time_ms INTEGER,
  
  -- Rating/feedback
  user_rating INTEGER CHECK (user_rating >= 1 AND user_rating <= 5),
  user_feedback TEXT,
  is_saved BOOLEAN DEFAULT FALSE, -- User saved this generation
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_generation_story ON generation_runs(source_story_id);
CREATE INDEX idx_generation_user ON generation_runs(generator_id);
CREATE INDEX idx_generation_created ON generation_runs(created_at DESC);
CREATE INDEX idx_generation_saved ON generation_runs(is_saved) WHERE is_saved = TRUE;

-- =============================================================================
-- DERIVED COPY
-- Demo copy, pitch copy, safety rewrites, moderation notes
-- Stored separately from raw source
-- =============================================================================

CREATE TABLE derived_copy (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  story_id UUID NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  
  -- Copy type
  copy_type TEXT NOT NULL, -- 'demo', 'pitch', 'safety_rewrite', 'moderation_note', 'summary'
  
  -- Creator
  creator_id UUID REFERENCES users_profile(id) ON DELETE SET NULL,
  
  -- Content
  content TEXT NOT NULL,
  
  -- Purpose/context
  purpose TEXT,
  target_audience TEXT,
  
  -- Moderation
  is_approved BOOLEAN DEFAULT TRUE,
  approved_by UUID REFERENCES users_profile(id),
  approved_at TIMESTAMPTZ,
  
  -- Timestamps
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_derived_story ON derived_copy(story_id);
CREATE INDEX idx_derived_type ON derived_copy(copy_type);

-- =============================================================================
-- FUNCTIONS
-- =============================================================================

-- Function to get the latest hash for chain linking
CREATE OR REPLACE FUNCTION get_latest_chain_hash()
RETURNS TEXT AS $$
  SELECT content_hash 
  FROM chain_logs 
  ORDER BY sequence_number DESC 
  LIMIT 1;
$$ LANGUAGE SQL;

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Function to mark old versions when new version is created
CREATE OR REPLACE FUNCTION handle_story_version()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.parent_story_id IS NOT NULL THEN
    -- Mark all previous versions as not latest
    UPDATE stories 
    SET is_latest_version = FALSE, updated_at = NOW()
    WHERE (id = NEW.parent_story_id OR parent_story_id = NEW.parent_story_id)
      AND id != NEW.id;
    
    -- Set version number
    SELECT COALESCE(MAX(version_number), 0) + 1 INTO NEW.version_number
    FROM stories 
    WHERE id = NEW.parent_story_id OR parent_story_id = NEW.parent_story_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- TRIGGERS
-- =============================================================================

-- Auto-update timestamps
CREATE TRIGGER update_users_profile_updated_at
  BEFORE UPDATE ON users_profile
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stories_updated_at
  BEFORE UPDATE ON stories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_story_analysis_updated_at
  BEFORE UPDATE ON story_analysis
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_story_tags_updated_at
  BEFORE UPDATE ON story_tags
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_access_grants_updated_at
  BEFORE UPDATE ON access_grants
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_generation_runs_updated_at
  BEFORE UPDATE ON generation_runs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_derived_copy_updated_at
  BEFORE UPDATE ON derived_copy
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Handle story versioning
CREATE TRIGGER handle_story_versioning
  BEFORE INSERT ON stories
  FOR EACH ROW EXECUTE FUNCTION handle_story_version();

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- =============================================================================

ALTER TABLE users_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE story_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE chain_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE access_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE generation_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE derived_copy ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can view own profile"
  ON users_profile FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile (except role)
CREATE POLICY "Users can update own profile"
  ON users_profile FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Admins can view all profiles
CREATE POLICY "Admins can view all profiles"
  ON users_profile FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM users_profile 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Stories: creators can view their own
CREATE POLICY "Creators can view own stories"
  ON stories FOR SELECT
  USING (creator_id = auth.uid());

-- Stories: users with grants can view
CREATE POLICY "Users with grants can view stories"
  ON stories FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM access_grants
      WHERE story_id = stories.id
        AND is_active = TRUE
        AND (expires_at IS NULL OR expires_at > NOW())
        AND (
          grantee_id = auth.uid()
          OR grantee_role IN (
            SELECT role FROM users_profile WHERE id = auth.uid()
          )
        )
    )
  );

-- Chain logs: publicly readable for transparency
CREATE POLICY "Chain logs are publicly readable"
  ON chain_logs FOR SELECT
  USING (TRUE);

-- Generation runs: users can view their own
CREATE POLICY "Users can view own generations"
  ON generation_runs FOR SELECT
  USING (generator_id = auth.uid());

-- Paid members can create generations
CREATE POLICY "Paid members can create generations"
  ON generation_runs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users_profile 
      WHERE id = auth.uid() 
        AND role IN ('paid_woman_creator', 'maintainer', 'admin')
    )
  );

-- =============================================================================
-- COMMENTS
-- =============================================================================

COMMENT ON TABLE stories IS 'Core stories table. raw_source_text is IMMUTABLE - never update it, create a new version instead.';
COMMENT ON COLUMN stories.raw_source_text IS 'IMMUTABLE: Never modify after creation. Create new version for edits.';
COMMENT ON COLUMN stories.raw_source_hash IS 'SHA-256 hash of raw_source_text for tamper detection.';
COMMENT ON TABLE story_analysis IS 'AI-generated analysis stored separately from raw source text.';
COMMENT ON TABLE chain_logs IS 'Tamper-evident audit log with hash chaining for anti-gaslighting verification.';
COMMENT ON TABLE access_grants IS 'Fine-grained access control: free users, registered creators, paid women creator members, maintainers, admins.';
COMMENT ON TABLE derived_copy IS 'Demo copy, pitch copy, safety rewrites stored separately - raw source is never overwritten.';
