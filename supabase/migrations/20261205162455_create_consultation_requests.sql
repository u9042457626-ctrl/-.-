/*
# Consultation requests table

1. New Tables
- `consultation_requests` — stores every booking request from the "Расставание / Развод" landing page.
  - `id` (uuid, primary key) — unique request id.
  - `name` (text, not null) — visitor's name.
  - `phone` (text, not null) — visitor's phone number.
  - `contact_method` (text, not null) — preferred contact method: MAX, Telegram, WhatsApp or Телефонный звонок.
  - `comment` (text) — optional comment from the visitor.
  - `page_url` (text) — full address of the page where the request was submitted.
  - `utm` (jsonb) — captured UTM parameters (utm_source, utm_medium, utm_campaign, utm_content, utm_term).
  - `created_at` (timestamptz) — when the request was submitted.

2. Security
- RLS is enabled. No anon/authenticated policies are added: the table is write-only from the
  visitor's perspective — the edge function inserts rows using the service role (bypasses RLS),
  and nobody may read leads through the public Data API.
- GRANT INSERT to service_role only.
*/

CREATE TABLE IF NOT EXISTS consultation_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  contact_method text NOT NULL,
  comment text,
  page_url text,
  utm jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE consultation_requests ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON consultation_requests TO service_role;