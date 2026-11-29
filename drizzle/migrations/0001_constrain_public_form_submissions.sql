REVOKE INSERT ON TABLE public.checklist_signups FROM PUBLIC, anon, authenticated;
GRANT INSERT (name, email, whatsapp) ON public.checklist_signups TO anon, authenticated;
DROP POLICY "Anyone can request the checklist" ON public.checklist_signups;
CREATE POLICY "Visitors can submit valid checklist requests" ON public.checklist_signups
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND position('@' IN email) > 1
  AND email !~ '[[:space:]]'
  AND char_length(btrim(whatsapp)) BETWEEN 1 AND 30
);
REVOKE INSERT ON TABLE public.contact_messages FROM PUBLIC, anon, authenticated;
GRANT INSERT (name, email, whatsapp, topic, message) ON public.contact_messages TO anon, authenticated;
DROP POLICY "Anyone can send a message" ON public.contact_messages;
CREATE POLICY "Visitors can submit valid contact messages" ON public.contact_messages
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND position('@' IN email) > 1
  AND email !~ '[[:space:]]'
  AND (whatsapp IS NULL OR char_length(whatsapp) <= 30)
  AND (topic IS NULL OR char_length(topic) <= 120)
  AND char_length(btrim(message)) BETWEEN 1 AND 2000
);