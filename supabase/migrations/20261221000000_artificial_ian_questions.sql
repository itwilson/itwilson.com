-- What visitors ask Artificial Ian, and whether it could answer.
-- Contact details are removed before a question is saved, and the question
-- text is cleared after 90 days by /api/forget-questions.

create table public.artificial_ian_questions (
  id bigint generated always as identity primary key,
  asked_at timestamptz not null default now(),
  -- Null once it is 90 days old.
  question text check (char_length(question) <= 600),
  -- The page the chat was open on.
  page text check (char_length(page) <= 200),
  -- Whether the notes answered it. Null if the answer failed.
  covered boolean,
  -- Whether the visitor was pointed to the contact page.
  handed_off boolean not null default false,
  -- Which notes the answer used: "about" or a project's id.
  sources text[] not null default '{}',
  failed boolean not null default false
);

create index on public.artificial_ian_questions (asked_at);

-- Only the site's server can use this table. Row level security is on with no
-- policies, so Supabase's public keys can't read or write it.
alter table public.artificial_ian_questions enable row level security;
revoke all on public.artificial_ian_questions from anon, authenticated;
grant select, insert, update on public.artificial_ian_questions to service_role;
