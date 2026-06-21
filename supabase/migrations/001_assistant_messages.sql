create table if not exists public.assistant_messages (
  id uuid primary key,
  question text not null,
  answer text not null,
  intent text not null,
  topics text[] not null default '{}',
  confidence text not null check (confidence in ('high', 'medium', 'low')),
  sources jsonb not null default '[]'::jsonb,
  was_answered boolean not null default false,
  session_id text,
  created_at timestamptz not null default now()
);

create index if not exists assistant_messages_created_at_idx
  on public.assistant_messages (created_at desc);

create index if not exists assistant_messages_intent_idx
  on public.assistant_messages (intent);

create index if not exists assistant_messages_topics_idx
  on public.assistant_messages using gin (topics);

alter table public.assistant_messages enable row level security;

create policy "service role can manage assistant messages"
  on public.assistant_messages
  for all
  using (auth.role() = 'service_role')
  with check (auth.role() = 'service_role');
