-- Sample content. All of it is clearly placeholder copy that the owner
-- replaces through /admin — nothing here pretends to be a real client,
-- award or credential.
-- Idempotent: row insertions only run once, when the tables are empty.

INSERT INTO projects
  (id, slug, title, short_description, full_description, category, technologies, project_date, featured, published, sort_order, live_url, source_url)
SELECT 'demo000000000001', 'sample-project-alpha',
  'مشروع تجريبي — استبدله',
  'وصف تجريبي قصير يظهر على البطاقة.',
  'هذا محتوى تجريبي. سجّل الدخول إلى /admin ليستبدله بمشاريعك الحقيقية مع الصور والروابط.',
  'ويب', '["Next.js","TypeScript"]', '2025-01-01', 1, 1, 0, NULL, NULL
WHERE (SELECT COUNT(*) FROM projects) = 0;

INSERT INTO projects
  (id, slug, title, short_description, full_description, category, technologies, project_date, featured, published, sort_order)
SELECT 'demo000000000002', 'sample-project-beta',
  'مشروع تجريبي ٢ — استبدله',
  'وصف تجريبي قصير يظهر على البطاقة.',
  'محتوى تجريبي — عدّله من لوحة التحكم.',
  'تطبيق تفاعلي', '["React","Motion"]', '2025-03-01', 0, 1, 1
WHERE (SELECT COUNT(*) FROM projects) = 1;

INSERT INTO achievements
  (id, title, description, organization, date, published, sort_order)
SELECT 'demoach0000000001',
  'إنجاز تجريبي — استبدله',
  'هذا محتوى تجريبي يوضح شكل الإنجاز في الخط الزمني. عدّله من /admin/achievements.',
  'مؤسسة تجريبية', '2025-01-15', 1, 0
WHERE (SELECT COUNT(*) FROM achievements) = 0;
