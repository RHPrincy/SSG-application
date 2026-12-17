-- Add strict input validation to email queue RPC functions.
-- Restricts queue_name to known queues, enforces payload structure,
-- and bounds batch_size / vt to prevent abuse.

CREATE OR REPLACE FUNCTION public.enqueue_email(queue_name text, payload jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  -- Validate queue name (allow main queues + their DLQs)
  IF queue_name IS NULL OR queue_name NOT IN (
    'auth_emails', 'transactional_emails',
    'auth_emails_dlq', 'transactional_emails_dlq'
  ) THEN
    RAISE EXCEPTION 'Invalid queue_name: %', queue_name USING ERRCODE = '22023';
  END IF;

  -- Payload must be a JSON object
  IF payload IS NULL OR jsonb_typeof(payload) <> 'object' THEN
    RAISE EXCEPTION 'payload must be a non-null JSON object' USING ERRCODE = '22023';
  END IF;

  -- Required fields for a sendable message
  IF NOT (payload ? 'to') OR jsonb_typeof(payload->'to') <> 'string'
     OR length(payload->>'to') = 0 OR length(payload->>'to') > 320 THEN
    RAISE EXCEPTION 'payload.to must be a string (1-320 chars)' USING ERRCODE = '22023';
  END IF;

  IF payload ? 'subject' AND length(payload->>'subject') > 998 THEN
    RAISE EXCEPTION 'payload.subject too long' USING ERRCODE = '22023';
  END IF;

  -- Cap overall payload size at 256 KB to prevent queue abuse
  IF octet_length(payload::text) > 262144 THEN
    RAISE EXCEPTION 'payload exceeds 256KB limit' USING ERRCODE = '22023';
  END IF;

  RETURN pgmq.send(queue_name, payload);
EXCEPTION WHEN undefined_table THEN
  PERFORM pgmq.create(queue_name);
  RETURN pgmq.send(queue_name, payload);
END;
$function$;

CREATE OR REPLACE FUNCTION public.read_email_batch(queue_name text, batch_size integer, vt integer)
 RETURNS TABLE(msg_id bigint, read_ct integer, message jsonb)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  IF queue_name IS NULL OR queue_name NOT IN (
    'auth_emails', 'transactional_emails',
    'auth_emails_dlq', 'transactional_emails_dlq'
  ) THEN
    RAISE EXCEPTION 'Invalid queue_name: %', queue_name USING ERRCODE = '22023';
  END IF;

  IF batch_size IS NULL OR batch_size < 1 OR batch_size > 100 THEN
    RAISE EXCEPTION 'batch_size must be between 1 and 100' USING ERRCODE = '22023';
  END IF;

  IF vt IS NULL OR vt < 1 OR vt > 3600 THEN
    RAISE EXCEPTION 'vt (visibility timeout) must be between 1 and 3600 seconds' USING ERRCODE = '22023';
  END IF;

  RETURN QUERY SELECT r.msg_id, r.read_ct, r.message FROM pgmq.read(queue_name, vt, batch_size) r;
EXCEPTION WHEN undefined_table THEN
  PERFORM pgmq.create(queue_name);
  RETURN;
END;
$function$;

CREATE OR REPLACE FUNCTION public.delete_email(queue_name text, message_id bigint)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
BEGIN
  IF queue_name IS NULL OR queue_name NOT IN (
    'auth_emails', 'transactional_emails',
    'auth_emails_dlq', 'transactional_emails_dlq'
  ) THEN
    RAISE EXCEPTION 'Invalid queue_name: %', queue_name USING ERRCODE = '22023';
  END IF;

  IF message_id IS NULL OR message_id < 1 THEN
    RAISE EXCEPTION 'message_id must be a positive integer' USING ERRCODE = '22023';
  END IF;

  RETURN pgmq.delete(queue_name, message_id);
EXCEPTION WHEN undefined_table THEN
  RETURN FALSE;
END;
$function$;

CREATE OR REPLACE FUNCTION public.move_to_dlq(source_queue text, dlq_name text, message_id bigint, payload jsonb)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE new_id BIGINT;
BEGIN
  IF source_queue IS NULL OR source_queue NOT IN ('auth_emails', 'transactional_emails') THEN
    RAISE EXCEPTION 'Invalid source_queue: %', source_queue USING ERRCODE = '22023';
  END IF;

  IF dlq_name IS NULL OR dlq_name NOT IN ('auth_emails_dlq', 'transactional_emails_dlq') THEN
    RAISE EXCEPTION 'Invalid dlq_name: %', dlq_name USING ERRCODE = '22023';
  END IF;

  -- DLQ must correspond to source queue
  IF dlq_name <> source_queue || '_dlq' THEN
    RAISE EXCEPTION 'dlq_name must match source_queue' USING ERRCODE = '22023';
  END IF;

  IF message_id IS NULL OR message_id < 1 THEN
    RAISE EXCEPTION 'message_id must be a positive integer' USING ERRCODE = '22023';
  END IF;

  IF payload IS NULL OR jsonb_typeof(payload) <> 'object' THEN
    RAISE EXCEPTION 'payload must be a non-null JSON object' USING ERRCODE = '22023';
  END IF;

  IF octet_length(payload::text) > 262144 THEN
    RAISE EXCEPTION 'payload exceeds 256KB limit' USING ERRCODE = '22023';
  END IF;

  SELECT pgmq.send(dlq_name, payload) INTO new_id;
  PERFORM pgmq.delete(source_queue, message_id);
  RETURN new_id;
EXCEPTION WHEN undefined_table THEN
  BEGIN
    PERFORM pgmq.create(dlq_name);
  EXCEPTION WHEN OTHERS THEN
    NULL;
  END;
  SELECT pgmq.send(dlq_name, payload) INTO new_id;
  BEGIN
    PERFORM pgmq.delete(source_queue, message_id);
  EXCEPTION WHEN undefined_table THEN
    NULL;
  END;
  RETURN new_id;
END;
$function$;