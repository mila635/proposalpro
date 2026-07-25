/*
# ProposalPro — Initial Schema

Creates the core tables for the ProposalPro application.

## New Tables

### proposals
Stores each proposal with its metadata and rich-text content.
- id (uuid, primary key)
- title (text) — proposal headline
- client_name (text) — name of the client/prospect
- status (text) — 'draft' | 'sent' | 'won' | 'lost'
- content (text) — markdown body of the proposal
- value (numeric, nullable) — deal value in USD
- due_date (date, nullable) — proposal deadline
- tags (text[]) — freeform tag labels
- created_at / updated_at (timestamptz)

### proposal_sections
Reusable content blocks (executive summary, scope, pricing, etc.)
- id (uuid, primary key)
- proposal_id (uuid, FK → proposals)
- title (text)
- content (text)
- position (int) — order within the proposal
- created_at / updated_at

## Security

RLS enabled on both tables.
No auth required (single-tenant / no sign-in) — policies grant anon + authenticated full CRUD.
*/

CREATE TABLE IF NOT EXISTS proposals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  client_name text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','sent','won','lost')),
  content text NOT NULL DEFAULT '',
  value numeric(15,2),
  due_date date,
  tags text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS proposal_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  proposal_id uuid NOT NULL REFERENCES proposals(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_proposals_status ON proposals(status);
CREATE INDEX IF NOT EXISTS idx_proposals_created_at ON proposals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_proposal_sections_proposal_id ON proposal_sections(proposal_id);
CREATE INDEX IF NOT EXISTS idx_proposal_sections_position ON proposal_sections(proposal_id, position);

ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposal_sections ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_proposals" ON proposals;
CREATE POLICY "anon_select_proposals" ON proposals FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_proposals" ON proposals;
CREATE POLICY "anon_insert_proposals" ON proposals FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_proposals" ON proposals;
CREATE POLICY "anon_update_proposals" ON proposals FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_proposals" ON proposals;
CREATE POLICY "anon_delete_proposals" ON proposals FOR DELETE TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_sections" ON proposal_sections;
CREATE POLICY "anon_select_sections" ON proposal_sections FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_sections" ON proposal_sections;
CREATE POLICY "anon_insert_sections" ON proposal_sections FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_sections" ON proposal_sections;
CREATE POLICY "anon_update_sections" ON proposal_sections FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_sections" ON proposal_sections;
CREATE POLICY "anon_delete_sections" ON proposal_sections FOR DELETE TO anon, authenticated USING (true);
