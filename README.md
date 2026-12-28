# NEXT — استوديو هندسة إبداعية

موقع استوديو تفاعلي ثنائي اللغة (العربية / الإنجليزية) مبني بـ **Next.js 16** ويعمل على **Cloudflare Workers** عبر OpenNext، مع لوحة تحكم كاملة لإدارة المحتوى.

الموقع الرئيسي هو **رحلة المجموعة الشمسية التفاعلية**: مشهد ثلاثي الأبعاد (Three.js) يتنقّل الزائر فيه بين ست محطات — الانطلاق، أعمالنا (كواكب وأقمار تمثّل المشاريع)، ما نبنيه (الخدمات)، الفريق، المسار، وتواصل — مع ثقب أسود في نهاية الرحلة.

## المميزات

- تجربة مجموعة شمسية ثلاثية الأبعاد مع تجوّل تفاعلي بين الكواكب والثقب الأسود.
- واجهة عربية (RTL) وإنجليزية (LTR) مع تبديل فوري للغة وحفظ التفضيل في كوكي `locale`.
- المشاريع المنشورة من لوحة التحكم تظهر كأقمار حول كوكب «أعمالنا»، ويمكن تبديل المشروع بالضغط على أي قمر أو من قائمة المشاريع.
- بيانات التواصل (البريد، واتساب، GitHub) تُقرأ من إعدادات الموقع.
- لوحة تحكم `/admin` لإدارة المشاريع والإنجازات والإعدادات والرسائل، مع رفع الصور إلى R2.
- نقطة وصول عامة `/api/content` تُغذّي التجربة الشمسية ببيانات D1.
- نموذج تواصل يُخزَّن في قاعدة بيانات D1 عبر `/api/contact`.

## التقنيات

| الطبقة | التقنية |
| --- | --- |
| الإطار | Next.js 16 (App Router), React 19, TypeScript |
| المشهد ثلاثي الأبعاد | Three.js r128 (يُحمَّل من CDN) |
| التنسيق | Tailwind CSS v4 (لوحة التحكم), CSS مخصّص (تجربة المجموعة الشمسية) |
| الاستضافة | Cloudflare Workers عبر `@opennextjs/cloudflare` |
| البيانات | Cloudflare D1 (SQLite) + R2 (الملفات) |
| المصادقة | `@freebuff/auth` (تسجيل الدخول عبر Freebuff OIDC) |

## المتطلبات

- Node.js **20.9 أو أحدث** (مُوصى به 22 أو 24)
- npm

## التشغيل المحلي

```bash
# 1. تثبيت الحزم
npm install

# 2. إنشاء ملف البيئة
cp .env.example .env        # macOS / Linux
Copy-Item .env.example .env # Windows PowerShell
```

عدّل القيم في `.env` عند الحاجة (انظر [متغيرات البيئة](#متغيرات-البيئة)).

```bash
# 3. تهيئة قاعدة البيانات المحلية (D1) — مرة واحدة عند أول تشغيل
npx wrangler d1 execute freebuff-next-db-local --local --config freebuff.wrangler.jsonc --file=migrations/0001_init.sql
npx wrangler d1 execute freebuff-next-db-local --local --config freebuff.wrangler.jsonc --file=migrations/0002_seed_sample.sql
npx wrangler d1 execute freebuff-next-db-local --local --config freebuff.wrangler.jsonc --file=migrations/0003_solar_seed.sql

# 4. تشغيل خادم التطوير
npm run dev
```

افتح [http://localhost:8787](http://localhost:8787) — سيُحوَّل تلقائياً إلى `/ar` (أو `/en` حسب تفضيل اللغة المحفوظ).

- `migrations/0001_init.sql` ينشئ الجداول.
- `migrations/0002_seed_sample.sql` يضيف محتوى تجريبياً عاماً.
- `migrations/0003_solar_seed.sql` يستبدل المحتوى التجريبي بمشاريع الاستوديو الأربعة وإعدادات «NEXT» المتناسقة مع تصميم المجموعة الشمسية (آمن للتشغيل المتكرر).
- في وضع التطوير يعمل Wrangler محلياً بمحاكاة D1 و R2، وتُحفظ البيانات مؤقتاً داخل `.wrangler/` (غير مرفوع إلى Git).

## متغيرات البيئة

| المتغير | الوصف | مثال |
| --- | --- | --- |
| `FREEBUFF_CLIENT_ID` | معرف عميل OIDC العام لتسجيل الدخول عبر Freebuff (ليس سراً) | `...` |
| `FREEBUFF_ISSUER` | عنوان مزوّد الهوية | `https://freebuff.com/oidc` |
| `APP_ORIGIN` | الأصل القانوني للموقع المستخدم في روابط المصادقة | `http://localhost:8787` |
| `ADMIN_REQUIRE_LOGIN` | اجعله `1` لتفعيل حماية لوحة التحكم بتسجيل الدخول | `1` |
| `ADMIN_EMAIL` | بريد (أو بريدات مفصولة بفواصل) حساب Freebuff الخاص بالمالك | `you@example.com` |
| `ADMIN_SUBS` | معرفات المستخدم `user.sub` الثابتة (اختياري، بديل/إضافة للبريد) | `...` |

> **ملاحظة أمنية:** ملف `.env` غير مرفوع إلى Git. لا تضع أسرار الإنتاج فيه؛ أضفها في إعدادات الاستضافة (Freebuff Sites أو Cloudflare).

### لوحة التحكم والمصادقة

- في الوضع الافتراضي تكون لوحة التحكم `/admin` **مفتوحة** بدون تسجيل دخول (مناسب للاستخدام المحلي فقط).
- لتفعيل الحماية في الإنتاج:
  1. اضبط `ADMIN_REQUIRE_LOGIN=1`.
  2. اضبط `ADMIN_EMAIL` ببريد حساب Freebuff الخاص بك (أو `ADMIN_SUBS`).
  3. سجّل الدخول من صفحة `/admin` عبر Freebuff.
- لتسجيل معرف عميل تطوير جديد:

```bash
npx @freebuff/auth register --project <project> --name "Astra Portfolio" \
  --environment development --redirect-uri http://localhost:8787/auth/freebuff/callback
```

## أوامر مفيدة

| الأمر | الوظيفة |
| --- | --- |
| `npm run dev` | تشغيل خادم التطوير على المنفذ 8787 |
| `npm run build` | بناء التطبيق |
| `npm run start` | تشغيل نسخة الإنتاج المبنية |
| `npm run typecheck` | فحص أنواع TypeScript |

## بنية المشروع

```text
src/
  app/
    page.tsx             # تحويل الجذر / إلى لغة الزائر المحفوظة
    [lang]/              # صفحة التجربة الشمسية (ar / en)
    admin/               # لوحة التحكم (مشاريع، إنجازات، رسائل، إعدادات)
    api/                 # contact, content, files, upload
    auth/freebuff/       # مسارات مصادقة Freebuff
  components/
    solar/               # SolarJourney (واجهة التجربة) + solar.css
    admin/               # مكونات لوحة التحكم
  lib/                   # D1 helpers، محتوى، i18n، مصادقة، ملفات
  proxy.ts               # Next 16 proxy: اللغة + جلسات المصادقة
public/
  solar-journey.js       # محرّك المشهد الشمسي (Three.js والتنقّل والمحتوى)
  next-logo.png
migrations/              # مخطط قاعدة البيانات D1 + البيانات التجريبية
freebuff.wrangler.jsonc  # إعداد Wrangler المحلي (D1 / R2 / Durable Objects)
freebuff.open-next.config.ts
```

## كيف يرتبط المحتوى بالتصميم الشمسي

- **أعمالنا**: كل مشروع منشور في `/admin/projects` يُعرض كقمر حول كوكب الأعمال؛ العنوان والوصف والتصنيف والرابط تُقرأ من `/api/content`.
- **تواصل**: بريد التواصل وحسابات GitHub وواتساب تُقرأ من `/admin/settings`.
- **اللغة**: التبديل بين `/ar` و `/en` يتم فورياً دون إعادة تحميل، ويُحفظ الاختيار في كوكي `locale`.
- أي تعديل من لوحة التحكم يظهر في الزيارة التالية (طلب `/api/content` بدون تخزين مؤقت).

## النشر

### Freebuff Sites

المشروع مُهيأ للنشر عبر Freebuff Sites؛ تقوم المنصة بتوليد إعدادات OpenNext/Wrangler وحقن متغيرات البيئة تلقائياً. أضف `ADMIN_REQUIRE_LOGIN=1` و `ADMIN_EMAIL` في إعدادات الموقع، وطبّق ملفات الترحيل (بما فيها `0003_solar_seed.sql`) على قاعدة بيانات الإنتاج.

### Cloudflare Workers يدوياً

1. أنشئ قاعدة بيانات D1 واربطها بالـ binding `DB`، وأنشئ حاوية R2 واربطها بالـ binding `FILES` (انظر `src/lib/env.ts`).
2. استبدل معرفات `freebuff.wrangler.jsonc` المحلية (قاعدة البيانات المحلية ذات المعرف `0000...0001` والحاويات المحلية) بمعرفات مواردك الحقيقية.
3. طبّق ملفات الترحيل على قاعدة البيانات البعيدة:

```bash
npx wrangler d1 execute <your-db-name> --remote --config freebuff.wrangler.jsonc --file=migrations/0001_init.sql
npx wrangler d1 execute <your-db-name> --remote --config freebuff.wrangler.jsonc --file=migrations/0002_seed_sample.sql
npx wrangler d1 execute <your-db-name> --remote --config freebuff.wrangler.jsonc --file=migrations/0003_solar_seed.sql
```

4. اضبط المتغيرات `FREEBUFF_CLIENT_ID` و `APP_ORIGIN` و `ADMIN_REQUIRE_LOGIN=1` و `ADMIN_EMAIL` (كأسرار/متغيرات في Cloudflare أو عبر `wrangler secret`)، وسجّل نطاق الإنتاج في عميل Freebuff OIDC.
5. ابنِ وانشر باستخدام OpenNext:

```bash
npx opennextjs-cloudflare build --openNextConfigPath=freebuff.open-next.config.ts -c freebuff.wrangler.jsonc
npx opennextjs-cloudflare deploy -c freebuff.wrangler.jsonc
```

## ملاحظات

- المشهد ثلاثي الأبعاد يعتمد على Three.js r128 من CDN؛ بدون اتصال بالإنترنت تظهر واجهة الأقسام مع رسالة بأن المشهد غير متاح.
- لوحة التحكم تسمح برفع الصور حتى 8MB وبأنواع محددة (PNG, JPEG, WebP, AVIF, GIF, SVG, PDF)، وتُخزَّن في R2 تحت `projects/` أو `achievements/` أو `profile/`.
- الملفان `freebuff.wrangler.jsonc` و `freebuff.open-next.config.ts` مُولَّدان لبيئة Freebuff المحلية؛ راجعهما قبل النشر اليدوي.
- مجلد `screenshots/` وملفات `.env` والملفات المؤقتة مستبعدة من Git عبر `.gitignore`.
