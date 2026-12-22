-- What Artificial Ian replied, as the visitor saw it. Null if the answer
-- failed, or once it is 90 days old.
alter table public.artificial_ian_questions
  add column answer text check (char_length(answer) <= 8000);
