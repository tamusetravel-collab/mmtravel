-- Bootstrap the first admin account (site owner) so /admin becomes reachable.
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'mmtravelcompany@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;