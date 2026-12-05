DROP POLICY IF EXISTS "Anyone can submit a booking" ON public.bookings;
CREATE POLICY "Anyone can submit a valid booking" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new' AND source = 'website'
  AND length(btrim(full_name)) BETWEEN 1 AND 200
  AND length(btrim(phone)) BETWEEN 3 AND 40
  AND (email IS NULL OR length(email) <= 255)
  AND (message IS NULL OR length(message) <= 5000)
  AND language IN ('en','ka')
);

DROP POLICY IF EXISTS "Anyone can submit a registration" ON public.registrations;
CREATE POLICY "Anyone can submit a valid registration" ON public.registrations FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'new'
  AND length(btrim(full_name)) BETWEEN 1 AND 200
  AND length(btrim(phone)) BETWEEN 3 AND 40
  AND length(btrim(tour)) BETWEEN 1 AND 300
  AND language IN ('en','ka')
);

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON public.contact_messages;
CREATE POLICY "Anyone can submit a valid contact message" ON public.contact_messages FOR INSERT TO anon, authenticated
WITH CHECK (
  length(btrim(full_name)) BETWEEN 1 AND 200
  AND length(btrim(email)) BETWEEN 3 AND 255
  AND (phone IS NULL OR length(phone) <= 40)
  AND length(btrim(message)) BETWEEN 1 AND 5000
  AND language IN ('en','ka')
);

DROP POLICY IF EXISTS "Anyone can create a conversation" ON public.chat_conversations;
CREATE POLICY "Anyone can create a valid conversation" ON public.chat_conversations FOR INSERT TO anon, authenticated
WITH CHECK (length(btrim(session_id)) BETWEEN 8 AND 128 AND language IN ('en','ka'));

DROP POLICY IF EXISTS "Anyone can insert chat messages" ON public.chat_messages;
CREATE POLICY "Anyone can insert valid chat messages" ON public.chat_messages FOR INSERT TO anon, authenticated
WITH CHECK (
  role IN ('user','assistant')
  AND length(content) BETWEEN 1 AND 8000
  AND created_at >= now() - interval '5 minutes'
);