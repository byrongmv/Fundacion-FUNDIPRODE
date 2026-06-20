-- ============================================================================
-- FUNDIPRODE — "Derechos en Línea" · Esquema Bloque A (PostgreSQL / Neon)
-- ----------------------------------------------------------------------------
-- Reemplaza la persistencia en archivos JSON (no funciona en Vercel serverless).
-- Solo incluye las tablas en uso HOY. El Bloque B (pagos: payments,
-- subscriptions, orders, order_items) se añade cuando se integre PayPal.
-- ============================================================================

-- ── CITAS ────────────────────────────────────────────────────────────────────
create table appointments (
  id         uuid primary key default gen_random_uuid(),
  proyecto   text        not null,        -- id de PROYECTOS_AGENDA (lib/agenda.ts)
  fecha      date        not null,
  hora       text        not null,        -- slot "HH:MM" de SLOTS_HORA
  nombre     text        not null,
  correo     text        not null,
  whatsapp   text        not null,
  motivo     text        not null,
  estado     text        not null default 'confirmada'
               check (estado in ('pendiente','confirmada','cancelada')),
  creada_en  timestamptz not null default now()
);
-- Imposibilita doble reserva del mismo slot a nivel de BD (a prueba de carreras).
create unique index uniq_slot_confirmado
  on appointments (fecha, hora) where estado = 'confirmada';
-- Lecturas de disponibilidad por día/mes.
create index idx_appointments_fecha on appointments (fecha);

-- ── DONANTES ─────────────────────────────────────────────────────────────────
create table donors (
  id              uuid        primary key default gen_random_uuid(),
  nombre          text        not null,
  correo          text        not null,
  telefono        text,                          -- opcional
  mensaje         text,
  consentimiento  boolean     not null default false,  -- formulario exige acepta=true
  consentimiento_en timestamptz,                 -- cuándo se otorgó el consentimiento
  creada_en       timestamptz not null default now()
);

-- ── PROGRESO ─────────────────────────────────────────────────────────────────
create table progress (
  id                   bigint generated always as identity primary key,
  user_id              text        not null,   -- Clerk userId (Clerk es dueño del usuario)
  modulo               text        not null,   -- slug de MODULOS (lib/progreso.ts)
  tipo                 text        not null check (tipo in ('mooc','juego')),
  nivel                smallint    not null check (nivel between 1 and 4),
  intento              smallint    not null,
  puntaje              smallint    not null check (puntaje between 0 and 100),
  total_preguntas      smallint    not null,
  respuestas_correctas smallint    not null,
  completado           boolean     not null default true,
  fecha                timestamptz not null default now()
);
create index idx_progress_user on progress (user_id);
create unique index uniq_intento on progress (user_id, modulo, nivel, intento);
