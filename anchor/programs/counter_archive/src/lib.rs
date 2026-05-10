use anchor_lang::prelude::*;

declare_id!("11111111111111111111111111111111");

#[program]
pub mod counter_archive {
    use super::*;

    pub fn sync_identity(ctx: Context<SyncIdentity>, identity_hash: [u8; 32], role: UserRole) -> Result<()> {
        emit!(IdentitySynced {
            owner: ctx.accounts.user.key(),
            identity_hash,
            role,
        });
        Ok(())
    }

    pub fn register_case_proof(
        ctx: Context<RegisterCaseProof>,
        source_hash: [u8; 32],
        category: Category,
        metadata_uri: String,
        fiction_layer: bool,
    ) -> Result<()> {
        require!(metadata_uri.as_bytes().len() <= 200, CounterArchiveError::MetadataTooLong);
        emit!(CaseProofRegistered {
            submitter: ctx.accounts.user.key(),
            source_hash,
            category,
            metadata_uri,
            fiction_layer,
        });
        Ok(())
    }
}

#[derive(Accounts)]
pub struct SyncIdentity<'info> {
    pub user: Signer<'info>,
}

#[derive(Accounts)]
pub struct RegisterCaseProof<'info> {
    pub user: Signer<'info>,
}

#[event]
pub struct IdentitySynced {
    pub owner: Pubkey,
    pub identity_hash: [u8; 32],
    pub role: UserRole,
}

#[event]
pub struct CaseProofRegistered {
    pub submitter: Pubkey,
    pub source_hash: [u8; 32],
    pub category: Category,
    pub metadata_uri: String,
    pub fiction_layer: bool,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]
pub enum UserRole {
    PublicViewer,
    VerifiedViewer,
    Contributor,
    PaidCreator,
    Maintainer,
    Admin,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]
pub enum Category {
    CreditTheft,
    ManufacturedLies,
    MisogynyCrimes,
    Other,
}

#[error_code]
pub enum CounterArchiveError {
    #[msg("Metadata URI too long")]
    MetadataTooLong,
}
