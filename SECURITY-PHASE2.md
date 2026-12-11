# Phase 2 security maintenance

Shared Supabase: parent-match ownership is enforced for INSERT and UPDATE on match_games. Unnecessary anonymous privileges and TRUNCATE/REFERENCES/TRIGGER privileges have been revoked. Existing records have no inconsistent parent ownership. Canonical migration: guoer11/ptcg-ranking, supabase/migrations/20261211022646_phase2_match_ownership_and_minimum_table_privileges.sql. No local data or session settings were changed.
