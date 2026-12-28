-- Align the database content with the NEXT solar-journey site.
-- Replaces the generic demo rows from 0002 with the four project slots and
-- studio settings the experience is designed around. Safe to run repeatedly.

DELETE FROM projects
WHERE id IN ('demo000000000001', 'demo000000000002')
   OR slug IN ('sample-project-alpha', 'sample-project-beta');

DELETE FROM achievements WHERE id = 'demoach0000000001';

INSERT OR REPLACE INTO projects
  (id, slug, title, short_description, full_description, category, technologies, project_date, live_url, source_url, featured, published, sort_order)
VALUES
  ('solar000000000001', 'client-website',
   'موقع [اسم العميل]',
   'موقع تعريفي سريع التحميل، تنقّله واضح ويبرز خدمات الشركة وأعمالها.',
   'موقع تعريفي سريع التحميل، تنقّله واضح ويبرز خدمات الشركة وأعمالها.',
   'موقع شركة', '["Next.js","TypeScript"]', '2025-01-01', NULL, NULL, 1, 1, 0),

  ('solar000000000002', 'interactive-app',
   'تطبيق [اسم المشروع]',
   'تطبيق ويب بواجهة سلسة، وكل شاشة فيه لها حالات وانتقالات مدروسة.',
   'تطبيق ويب بواجهة سلسة، وكل شاشة فيه لها حالات وانتقالات مدروسة.',
   'تطبيق تفاعلي', '["React","Motion"]', '2025-03-01', NULL, NULL, 0, 1, 1),

  ('solar000000000003', 'immersive-experience',
   'تجربة [اسم المشروع]',
   'تجربة غامرة داخل المتصفح تنقل الزائر بين مشاهد تتفاعل مع حركته.',
   'تجربة غامرة داخل المتصفح تنقل الزائر بين مشاهد تتفاعل مع حركته.',
   'تجربة ثلاثية الأبعاد', '["Three.js","WebGL"]', '2025-05-01', NULL, NULL, 0, 1, 2),

  ('solar000000000004', 'ai-tool',
   'أداة [اسم المشروع]',
   'واجهة تحاور المستخدم وتحلّل بياناته وتعيد له نتائج جاهزة للاستخدام.',
   'واجهة تحاور المستخدم وتحلّل بياناته وتعيد له نتائج جاهزة للاستخدام.',
   'أداة بالذكاء الاصطناعي', '["Next.js","AI"]', '2025-07-01', NULL, NULL, 0, 1, 3);

UPDATE settings SET
  site_name = 'NEXT',
  name = 'NEXT',
  job_title = 'استوديو هندسة إبداعية',
  bio = 'مواقع شركات وتطبيقات تفاعلية وتجارب مدعومة بالذكاء الاصطناعي. نصمّمها ونبرمجها بأيدينا، من الفكرة حتى الإطلاق.',
  skills = '["مواقع الشركات","تطبيقات تفاعلية","تجارب بالذكاء الاصطناعي","برمجة شاملة"]',
  interests = '["مواقع الشركات","تطبيقات تفاعلية","تجارب بالذكاء الاصطناعي","برمجة شاملة"]',
  default_language = 'ar',
  updated_at = datetime('now')
WHERE id = 1;
