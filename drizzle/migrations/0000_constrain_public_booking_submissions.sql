REVOKE INSERT ON TABLE public.bookings FROM PUBLIC, anon, authenticated;
GRANT INSERT (name, email, whatsapp, age_group, context, session_date, session_time) ON public.bookings TO anon, authenticated;
DROP POLICY "Anyone can request a booking" ON public.bookings;
CREATE POLICY "Visitors can submit valid booking requests" ON public.bookings
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(email)) BETWEEN 3 AND 255
  AND position('@' IN email) > 1
  AND position('@' IN email) < char_length(email)
  AND email !~ '[[:space:]]'
  AND char_length(btrim(whatsapp)) BETWEEN 1 AND 30
  AND (age_group IS NULL OR char_length(age_group) <= 60)
  AND (context IS NULL OR char_length(context) <= 1000)
  AND char_length(btrim(session_time)) BETWEEN 1 AND 20
);