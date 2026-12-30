# نشر مِخبَر

مِخبَر موقع ثابت (SPA + PWA) يمكن استضافته على أي خدمة ملفات ثابتة تدعم HTTPS. هذا الدليل يشرح الخطوات من البناء المحلي إلى موقع حيّ بنطاقك.

> **أهم قاعدة:** حدّد العنوان النهائي أولًا واضبط `SITE_URL` عليه قبل البناء والنشر. القيمة الافتراضية في الكود هي النطاق الرسمي `https://mikhtar.isroot.in/`؛ إن نشرت على نطاق مختلف ولم تضبط `SITE_URL` فستشير روابط المشاركة وخريطة الموقع و`robots.txt` إلى العنوان الخاطئ.

## 1. تجهيز الجهاز

- **Node.js:** الإصدار 24.14 أو أحدث (`node -v`).
- **pnpm:** الإصدار 11.10.0. يمكن تفعيله عبر `corepack enable`، أو تثبيته مباشرة. للتحقق: `pnpm -v`.
- **الوصول إلى Git:** المشروع مستودع Git مستقل، والمصادر المطلوبة للبناء موجودة داخله في `firmware-src/`.

إذا كان أمر `pnpm` معطّلًا على جهازك (كما يحدث أحيانًا مع shim قديم على Windows)، استخدم مدير الحزم المباشر عبر Node بدلًا منه. على جهاز التطوير الحالي المسار العامل هو:

```powershell
node "$env:LOCALAPPDATA\node\corepack\v1\pnpm\11.20.0\bin\pnpm.cjs" --version
```

يمكنك استبدال `pnpm` في الأوامر التالية بهذا الأمر. الأصلح أن تصلح تثبيت pnpm عبر `corepack enable` أو `npm install -g pnpm@11.10.0` ثم تفتح طرفية جديدة.

## 2. اختيار العنوان النهائي

لديك خياران:

1. **نطاق خاص (الأفضل للهوية طويلة الأمد):** اشترِ النطاق من أي مزوّد، مثل `mikhtar.example`، واستخدم `https://mikhtar.example/` بوصفه `SITE_URL`. (هذه أمثلة فقط؛ استبدلها بنطاقك.)
2. **نطاق مجاني من الاستضافة:** مثل `https://<اسم-المشروع>.pages.dev/` على Cloudflare Pages أو `https://<اسم-المشروع>.netlify.app/` على Netlify أو `https://<اسم-المشروع>.vercel.app/` على Vercel. غالبًا تحصل على العنوان بعد إنشاء المشروع؛ لذلك أنشئ المشروع أولًا، انسخ العنوان الفعلي، ثم ابنِ به وأعد الرفع.

يجب أن ينتهي `SITE_URL` بشرطة مائلة `/`.

## 3. البناء المحلي

من مجلد المشروع في PowerShell:

```powershell
cd C:\path\to\mikhtar-web
pnpm install --frozen-lockfile
pnpm check
pnpm build
```

لضبط العنوان واستخدام مدير الحزم المباشر (إن لزم):

```powershell
$env:SITE_URL = "https://<عنوانك-النهائي>/"
node "$env:LOCALAPPDATA\node\corepack\v1\pnpm\11.20.0\bin\pnpm.cjs" run build
```

ستجد الناتج في `dist/`. تأكد أن ملفات SEO تستخدم عنوانك:

```powershell
Select-String -Path dist\index.html,dist\robots.txt,dist\sitemap.xml -Pattern 'https://<عنوانك-النهائي>/'
```

ثم تحقق ألا يظهر أي عنوان افتراضي قديم:

```powershell
Select-String -Path dist\index.html,dist\robots.txt,dist\sitemap.xml -Pattern 'gehad-eng\.github\.io'
```

يُفترض ألا يُرجع الأمر الثاني أي نتيجة إن كان `SITE_URL` صحيحًا. لا تستخدم `dist/` إذا كانت النتيجة تحتوي العنوان المؤقت.

> لا ترفع `dist/` أو `.env` أو `.pnpm-store/` إلى Git؛ فهي مستثناة في `.gitignore`، والبناء يتم محليًا أو في خدمة الاستضافة.

## 4. النشر

### الخيار الأول (الحالي): GitHub Pages

المستودع مهيأ للنشر التلقائي على GitHub Pages عبر `.github/workflows/pages.yml`. عند كل دفع إلى الفرع `main` (أو عند تشغيل سير العمل يدويًا من Actions) يتم تثبيت الاعتماديات، ثم بناء الموقع، ثم نشر `dist/` إلى Pages.

1. من إعدادات المستودع على GitHub: **Settings → Pages → Build and deployment → Source**، اختر **GitHub Actions**.
2. تأكد من أن بيئة النشر `github-pages` مسموحة للفرع `main` (تُنشئها GitHub تلقائيًا عند أول نشر).
3. أضف النطاق المخصص **`mikhtar.isroot.in`** من: **Settings → Pages → Custom domain** ثم اضغط **Save**.
4. لدى مزوّد DNS الخاص بـ `isroot.in` أضف على النطاق `mikhtar.isroot.in` السجلات التالية:
   - أربعة سجلات **A** على الاسم `@` (أي `mikhtar.isroot.in` نفسه): `185.199.108.153` و`185.199.109.153` و`185.199.110.153` و`185.199.111.153`.
   - سجل **CNAME** على الاسم `www` يشير إلى `gehad-eng.github.io`، ليعمل `www.mikhtar.isroot.in` ويُعاد توجيهه إلى النطاق الأساسي.
   - لا تستخدم CNAME على الاسم `@`؛ لأن `mikhtar.isroot.in` منطقة فرعية لها سجلات NS وSOA أصلًا، ولذلك يرفض مزوّد DNS مشاركتها مع CNAME. استخدم سجلات A للنطاق الأساسي.
   - TTL: افتراضي (يشير إلى `60` ثانية في isroot.in).
5. انتظر انتشار DNS وتحقّق GitHub من النطاق، ثم فعّل **Enforce HTTPS**. قد تستغرق شهادة Let's Encrypt دقائق حتى تكتمل.
6. مع **GitHub Actions** يُحفظ النطاق المخصص ضمن إعدادات GitHub Pages للمستودع، ولا يعتمد النشر على وجود ملف CNAME داخل المستودع.

`vite.config.ts` يستخدم `base: "./"`، لذلك تعمل الروابط والأصول من جذر النطاق المخصص. لا يحتاج سير العمل إلى أي أسرار إضافية؛ يستخدم `GITHUB_TOKEN` المدمج بصلاحيات `pages: write` و`id-token: write`.

لإعادة النشر بعد دفع تعديلات إلى `main`، راقب التشغيل من تبويب **Actions** في المستودع. يمكن أيضًا تشغيله يدويًا من **Actions → Deploy to GitHub Pages → Run workflow**.

> ملاحظة: بعد نجاح GitHub Pages على النطاق المخصص، يصبح هو الاستضافة الأساسية. يبقى نشر Netlify التجريبي على `zingy-heliotrope-bb0e6d.netlify.app` نسخة احتياطية فقط إلى أن يُحذف أو يُعاد استخدامه.

### الخيار الثاني: Cloudflare Pages أو Netlify (رفع مباشر — دون إعداد خادم)

1. أنشئ حسابًا على [Cloudflare](https://dash.cloudflare.com/) أو [Netlify](https://app.netlify.com/).
2. **Cloudflare:** من لوحة التحكم: Workers & Pages → Create → Pages → **Direct Upload** → أنشئ مشروعًا باسم مناسب (يصبح عنوانه `https://<الاسم>.pages.dev/`) → ارفع محتويات مجلد `dist/` (المجلد نفسه بمحتوياته، وليس ملف ZIP إن كان الخيار يطلب مجلدًا).
3. **Netlify:** من [Netlify Drop](https://app.netlify.com/drop) اسحب مجلد `dist/` إلى الصفحة، أو استخدم Sites → Add new site → Deploy manually. بعد ذلك يمكنك تغيير اسم الموقع من Site configuration → Change site name للحصول على عنوان `https://<الاسم>.netlify.app/`.
4. بعد الحصول على العنوان الفعلي، أعد الخطوة 3 مع `$env:SITE_URL` مضبوطًا عليه، ثم أعد رفع `dist/` الجديد فوق النشر السابق.
5. **HTTPS:** تفعّل المنصتان HTTPS تلقائيًا على النطاق المجاني. لا تستخدم HTTP الخام لأن PWA والتخزين دون اتصال يحتاجان HTTPS.

ملاحظة: ترويسات الأمان والتخزين المؤقت الموجودة في `vercel.json` تخص Vercel؛ عند الرفع المباشر إلى منصة أخرى يعمل الموقع، لكن إن أردت الترويسات نفسها أضف ملف `_headers` (Netlify/Cloudflare Pages) أو إعدادات المنصة المناسبة. هذا تحسين اختياري وليس شرطًا للإطلاق.

### الخيار الثالث: Vercel عبر CLI

المشروع مهيأ لـ Vercel عبر `vercel.json` وسكربتات `deploy:*`، مع إيقاف النشر التلقائي عبر Git (`git.deploymentEnabled: false`). انشره من الجهاز بعد البناء:

```powershell
npx vercel@latest login
npx vercel@latest link
```

بعد ربط المشروع:

1. من لوحة Vercel: Project → Settings → Environment Variables، أضف `SITE_URL` بالقيمة النهائية (بشرطة مائلة) إلى بيئة **Production** (ويمكنك إضافتها إلى Preview أيضًا).
2. شغّل:

```powershell
npx vercel@latest pull --yes --environment=production
npx vercel@latest build --prod
npx vercel@latest deploy --prebuilt --prod
```

أو استخدم `pnpm deploy:prod` إن كان `pnpm` يعمل لديك. يتطلب البناء المحلي أن يكون Node وpnpm متاحين، والمصادر موجودة في `firmware-src/` لذلك لا حاجة إلى مستودع خارجي. إن أردت لاحقًا نشرًا تلقائيًا عند الدفع إلى GitHub، فعّل تكامل Git في Vercel أو أضف سير عمل CI ينفّذ الخطوات نفسها.

## 5. ربط نطاقك الخاص

1. في لوحة الاستضافة (Cloudflare Pages → Custom domains، Netlify → Domain management، Vercel → Settings → Domains) أضف نطاقك أو النطاق الفرعي.
2. اتبع **سجلات DNS التي تعرضها المنصة نفسها** حرفيًا (غالبًا سجل CNAME للنطاق الفرعي، وسجلات A/ALIAS أو NS للنطاق الجذر). لا تعتمد على عناوين IP منسوخة من دليل قديم.
3. انتظر انتشار DNS (قد يستغرق من دقائق إلى ساعات)، ثم فعّل HTTPS/Force HTTPS إن لم يكن مفعّلًا. على GitHub Pages استخدم **Enforce HTTPS**، وعلى المنصات الأخرى استخدم خيار **Force HTTPS** أو ما يقابله.
4. أضف النطاق النهائي إلى `SITE_URL`، وأعد البناء والنشر إن تغيّر العنوان. تحقق أن `https://نطاقك/` و`https://www.نطاقك/` يفتحان الموقع، واختر الشكل الرسمي الواحد (مثل غير www) ووجّه الآخر إليه.

## 6. التحقق بعد النشر

افتح الموقع في نافذة تصفح خاصة (أو بعد مسح الكاش) وتحقق مما يلي:

- [ ] الصفحة الرئيسية تفتح بالعربية RTL، والعنوان في التبويب: `مِخبَر | مختبر ESP32-S3 التفاعلي`.
- [ ] الواجهة والتذييل ونافذة «حول» والوثائق المنشورة تعرض اسم مِخبَر ومطوّره Gehad Dahman فقط، دون أي مشروع آخر.
- [ ] رابط «حول» يفتح الحوار ويعرض المطوّر Gehad Dahman ورابط GitHub الخاص بالمشروع.
- [ ] درس «أول دارة» (02) يعمل: اكتب `on` ثم `level 30` ثم `off` في المراقب التسلسلي وتغيّر حالة الـLED بصريًا.
- [ ] قارئ الشيفرة `#/lessons/02/code` يعرض الملفات والجولة والقصة والاستكشاف دون أخطاء.
- [ ] زر النسخ يعمل، وورقة البيانات والإعدادات (الوضع الداكن وتقليل الحركة) يعملان.
- [ ] على عرض 390 بكسل لا يوجد تمرير أفقي للصفحة.
- [ ] لا تظهر أخطاء في وحدة تحكم المتصفح (قد تظهر تحذيرات أداء WebGL في المتصفح المُدار آليًا فقط).
- [ ] `https://نطاقك/robots.txt` و`https://نطاقك/sitemap.xml` يشيران إلى نطاقك، و`/manifest.webmanifest` يعرض الاسم العربي و`lang: ar` و`dir: rtl`.
- [ ] بعد زيارة الموقع ثم قطْع الاتصال، تُفتح الصفحة والدروس المخزّنة (PWA). قد تحتاج إعادة تحميل أول مرة لتثبيت العامل.
- [ ] روابط GitHub في الموقع تشير إلى `https://github.com/gehad-eng/mikhtar-web`.

## 7. تحسين الظهور في محركات البحث

1. أضف الموقع إلى [Google Search Console](https://search.google.com/search-console/) بوصفه خاصية نطاق (تحقق عبر سجل DNS TXT) أو خاصية عنوان URL (ملف تحقق).
2. قدّم خريطة الموقع: `https://<نطاقك>/sitemap.xml`.
3. استخدم [Rich Results Test](https://search.google.com/test/rich-results) للتأكد من قراءة البيانات المنظمة، و[مُتحقّق Open Graph لمشاركة الروابط](https://developers.facebook.com/tools/debug/) لتحديث صورة المشاركة والعنوان.
4. يمكنك إضافة الموقع إلى Bing Webmaster Tools أيضًا. لا تحتاج إلى إضافة أي كود تتبّع إعلاني؛ المشروع مجاني ولا يحتوي على إعلانات.

## 8. التحديثات المستقبلية

بعد أي تعديل:

```powershell
$env:SITE_URL = "https://<عنوانك-النهائي>/"
pnpm check
pnpm build
```

على GitHub Pages يكفي الدفع إلى `main`؛ سيعيد سير العمل البناء والنشر تلقائيًا. على الاستضافات الأخرى أعد رفع `dist/` (أو نفّذ `deploy:prod` على Vercel). يتعرف المتصفح على Service Worker جديد عند أول زيارة بعد النشر؛ اطلب من المستخدمين إعادة التحميل إن استمروا على نسخة قديمة. تحقق من أن ملفات `LICENSE` و`firmware-src/LICENSE` لم تُحذف أو تُعدّل أثناء أي تحديث.

## استكشاف الأخطاء

| المشكلة | السبب المحتمل | الحل |
| --- | --- | --- |
| `pnpm` لا يُعرف | shim قديم أو Corepack غير مفعّل | استخدم مسار pnpm المباشر عبر Node كما في الخطوة 1، أو أعد تثبيت pnpm |
| فشل بناء قارئ الشيفرة | `firmware-src/` مفقود أو `FIRMWARE_DIR` خاطئ | تأكد من وجود `firmware-src/labs.json` وأن `FIRMWARE_DIR=firmware-src` |
| اختفاء الإحالات المرجعية | `REFERENCE_FILE` غير موجود | ضع ملف المرجع أو فعّل `VITE_REFERENCE_URL=""` لتعطيل الإحالات فقط |
| العنوان في المشاركة قديم | لم يُضبط `SITE_URL` وقت البناء | أعد البناء والنشر بالقيمة الصحيحة، ثم أعد فحص الرابط في أدوات المشاركة |
| PWA لا يعمل دون اتصال | الموقع على HTTP أو العامل لم يُثبّت بعد | استخدم HTTPS، وأعد تحميل الصفحة بعد أول زيارة |
