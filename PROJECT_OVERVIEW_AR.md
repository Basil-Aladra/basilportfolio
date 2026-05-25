# توثيق مشروع Basil Portfolio

## فكرة المشروع

هذا المشروع عبارة عن Portfolio شخصي تفاعلي للمصمم والمطور **Basil Adra**. الهدف منه عرض الهوية المهنية، الخبرات، الخدمات، المشاريع، دراسات الحالة، الشهادات، وطرق التواصل ضمن تجربة بصرية حديثة تعتمد على الحركة، التصميم الداكن، المؤثرات الدقيقة، والمعارض التفاعلية.

الموقع لا يعمل كتطبيق CRUD أو لوحة إدارة، بل كواجهة تعريفية احترافية مبنية لعرض الأعمال والخبرة بطريقة تسويقية/استعراضية عالية الجودة.

## التقنيات المستخدمة

- **Next.js 16.2.4** مع App Router.
- **React 19.2.4**.
- **TypeScript**.
- **Tailwind CSS 4** عبر `@tailwindcss/postcss`.
- **Framer Motion** للحركات، الانتقالات، التمرير، السحب، والمؤثرات.
- **Lucide React** للأيقونات.
- **clsx** و **tailwind-merge** لتجميع كلاسّات Tailwind بطريقة آمنة.
- **next/image** لتحسين الصور المحلية والخارجية.

## الصفحات والمسارات

- `/`
  الصفحة الرئيسية. تجمع أقسام Hero، About، القصة، المسار المهني، الخدمات، معرض الأعمال، والتواصل.

- `/projects`
  صفحة أرشيف المشاريع بالكامل مع فلاتر حسب التصنيف.

- `/projects/[slug]`
  صفحة ديناميكية لتفاصيل أي مشروع موجود في `projectsData`.

- `/projects/eng4you`
  دراسة حالة مخصصة لمشروع Eng4You بتصميم خاص، صور، Lightbox، ونظام تصميم.

- `/credentials`
  صفحة شهادات تفاعلية تعرض شهادات Front-End وBack-End مع بطاقات قابلة للسحب وفتح ملفات PDF.

## مصادر البيانات

- `src/lib/projectsData.ts`
  المصدر الأساسي للمشاريع المعروضة في الموقع. يحتوي على عنوان المشروع، الوصف، التصنيف، السنة، الدور، المدة، الوسوم، الصور، التحديات، الحلول، النتائج، وروابط العرض.

- `src/lib/data.ts`
  يحتوي على بيانات مشاريع تجريبية/قديمة بصيغة مختلفة. لا يظهر أنه المصدر الرئيسي الحالي لأرشيف المشاريع، لأن الصفحات الحديثة تستخدم `projectsData`.

- `src/app/credentials/page.tsx`
  يحتوي داخلياً على `credentialsData` الخاصة بالشهادات، مع الصور وروابط PDF.

## الهيكل العام للتطبيق

- `src/app`
  يحتوي على صفحات Next.js، التخطيط العام، التنسيقات العامة، ومسارات المشاريع والشهادات.

- `src/components/layout`
  يحتوي على عناصر التخطيط العامة مثل شريط التنقل والتذييل.

- `src/components/sections`
  يحتوي على أقسام الصفحة الرئيسية وصفحات العرض مثل Hero، About، Services، WorkGallery، ProjectCaseStudy، وغيرها.

- `src/components/ui`
  يحتوي على مكونات واجهة قابلة لإعادة الاستخدام مثل الأزرار المغناطيسية، المؤشر المخصص، العداد، Preloader، والأيقونات.

- `src/lib`
  يحتوي على الدوال المساعدة وبيانات المشاريع.

- `public`
  يحتوي على الصور، ملفات PDF، وأصول المشاريع والشهادات.

## وصف أهم الملفات

- `src/app/layout.tsx`
  التخطيط العام لكل الصفحات. يضيف الخط، `Navbar`، `Footer`، `FloatingHub`، `CustomCursor`، و`LayoutShell`.

- `src/app/page.tsx`
  يركب الصفحة الرئيسية من أقسام مستقلة: `Hero`, `About`, `AboutStory`, `ProfessionalPath`, `Services`, `WorkGallery`, `Contact`.

- `src/app/globals.css`
  يعرّف Tailwind، ألوان الثيم، الخلفية الداكنة، scrollbar، selection، ومؤثرات عامة مثل glow وnoise وmarquee.

- `src/app/projects/page.tsx`
  صفحة أرشيف المشاريع، تعتمد على `ProjectsArchive`.

- `src/app/projects/[slug]/page.tsx`
  يولد metadata وstatic params من `projectsData`، ثم يعرض المشروع عبر `ProjectCaseStudy`.

- `src/app/projects/eng4you/page.tsx`
  صفحة خاصة بمشروع Eng4You، فيها Hero مخصص، صور رئيسية، tooltips، lightbox، ونظام تصميم.

- `src/app/credentials/page.tsx`
  صفحة شهادات تفاعلية مع بطاقات draggable وتأثيرات hover وفتح ملفات PDF.

- `src/components/layout/Navbar.tsx`
  شريط تنقل تفاعلي يدعم desktop/mobile، يراقب scroll، يحدد القسم النشط، ويعرض قائمة موبايل كاملة.

- `src/components/layout/Footer.tsx`
  تذييل يحتوي على نبذة، روابط اجتماعية، روابط تصفح، بريد إلكتروني، ومعلومات الموقع.

- `src/components/sections/Hero.tsx`
  القسم الأول في الصفحة الرئيسية، يعرض الهوية المهنية والروابط الاجتماعية والمؤثرات البصرية.

- `src/components/sections/About.tsx`
  قسم القدرات والخدمات الأساسية مثل UI/UX، التطوير، والمنتجات الرقمية.

- `src/components/sections/AboutStory.tsx`
  قسم سردي عن الخلفية والخبرة مع badges وحركات مرتبطة بالتمرير.

- `src/components/sections/ProfessionalPath.tsx`
  Timeline للمسار المهني والخبرات.

- `src/components/sections/Services.tsx`
  يعرض الخدمات المقدمة وحزم العمل أو أنواع الخدمات.

- `src/components/sections/WorkGallery.tsx`
  المعرض الرئيسي للمشاريع في الصفحة الرئيسية، يستخدم `projectsData`.

- `src/components/sections/ProjectsArchive.tsx`
  أرشيف كامل للمشاريع مع فلترة حسب التصنيف.

- `src/components/sections/ProjectCaseStudy.tsx`
  قالب عام لدراسة حالة أي مشروع ديناميكي.

- `src/components/sections/Projects.tsx`
  قسم مشاريع بديل/قديم يعتمد على `src/lib/data.ts`.

- `src/components/sections/NFCShowcase.tsx`
  قسم عرض خاص لفكرة NFC أو مشروع NFC، غير مركب حالياً في الصفحة الرئيسية.

- `src/components/sections/TeamSection.tsx`
  قسم فريق/أعضاء، غير مركب حالياً في الصفحة الرئيسية.

- `src/components/sections/Contact.tsx`
  قسم التواصل مع روابط اجتماعية وبريد ونموذج واجهة.

- `src/components/ui/LayoutShell.tsx`
  غلاف عام يستخدم غالباً لتشغيل preloader أو تنظيم ظهور المحتوى.

- `src/components/ui/CustomCursor.tsx`
  مؤشر مخصص للماوس مع تأثيرات تفاعلية.

- `src/components/ui/FloatingHub.tsx`
  عنصر عائم للوصول السريع، يتضمن رابط CV ومعاينة.

- `src/components/ui/MagneticButton.tsx`
  زر بتأثير magnetic hover.

- `src/components/ui/Button.tsx`
  مكون زر عام.

- `src/components/ui/StatCounter.tsx`
  عداد أرقام متحرك للنتائج والإحصاءات.

- `src/components/ui/Preloader.tsx`
  شاشة تحميل أو تمهيد متحركة.

- `src/components/ui/Icons.tsx`
  أيقونات SVG محلية مثل GitHub وTwitter وLinkedIn.

- `src/lib/utils.ts`
  دالة `cn` لدمج كلاسّات CSS باستخدام `clsx` و`tailwind-merge`.

## الملفات العامة والإعدادات

- `package.json`
  تعريف المشروع والسكريبتات والاعتمادات.

- `package-lock.json`
  قفل نسخ الاعتمادات الخاصة بـ npm.

- `next.config.ts`
  إعداد Next.js، ويسمح بصور Unsplash عبر `remotePatterns`.

- `tsconfig.json`
  إعداد TypeScript، يتضمن alias `@/*` إلى `src/*`.

- `eslint.config.mjs`
  إعداد ESLint الخاص بـ Next.js وTypeScript.

- `postcss.config.mjs`
  إعداد PostCSS لتشغيل Tailwind CSS 4.

- `README.md`
  README الافتراضي من create-next-app.

- `AGENTS.md`
  تعليمات خاصة بالعمل داخل هذا المشروع للوكلاء.

- `CLAUDE.md`
  ملف ملاحظات مختصر.

- `.gitignore`
  الملفات والمجلدات المستثناة من Git.

## شجرة الملفات الحالية

```text
basilportfolio/
├── AGENTS.md
├── CLAUDE.md
├── README.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── public/
│   ├── credentials/
│   │   ├── foothill-backend.pdf
│   │   ├── foothill-backend.png
│   │   ├── udacity-frontend.pdf
│   │   └── udacity-frontend.png
│   ├── projects/
│   │   ├── ecommerce/
│   │   │   ├── p1p1.png
│   │   │   ├── p1p2.png
│   │   │   ├── p1p3.png
│   │   │   ├── p1p4.png
│   │   │   ├── p1p5.png
│   │   │   ├── p2p1.png
│   │   │   ├── p2p2.png
│   │   │   ├── p2p3.png
│   │   │   └── p2p4.png
│   │   ├── farmwebsite/
│   │   │   ├── fr1.png
│   │   │   ├── fr2.png
│   │   │   └── fr3.png
│   │   ├── freelancer/
│   │   │   ├── f1.png
│   │   │   ├── f2.png
│   │   │   ├── f3.png
│   │   │   └── f4.png
│   │   ├── mobileapp/
│   │   │   └── m1.png
│   │   ├── nfcproject/
│   │   │   ├── n1.png
│   │   │   └── n2.png
│   │   └── website/
│   │       ├── w1.png
│   │       └── w2.png
│   ├── synergy/
│   │   ├── AhmedAlawneh.jpg
│   │   ├── SalamQarish.jpeg
│   │   ├── jamal_server.png
│   │   ├── meBasilAdra_v2.jpeg
│   │   └── secret_member.png
│   ├── work/
│   │   ├── Article.jpg
│   │   ├── Article.png
│   │   ├── Dashboard-2.jpg
│   │   ├── Dashboard-2.png
│   │   ├── HomeDashboard.jpg
│   │   ├── HomeDashboard.png
│   │   ├── HomePage.jpg
│   │   ├── HomePage.png
│   │   ├── SignInEmpty.jpg
│   │   ├── SignInEmpty.png
│   │   ├── signupselectaccounttype.jpg
│   │   └── signupselectaccounttype.png
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
└── src/
    ├── app/
    │   ├── credentials/
    │   │   └── page.tsx
    │   ├── projects/
    │   │   ├── [slug]/
    │   │   │   └── page.tsx
    │   │   ├── eng4you/
    │   │   │   └── page.tsx
    │   │   └── page.tsx
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── layout/
    │   │   ├── Footer.tsx
    │   │   └── Navbar.tsx
    │   ├── sections/
    │   │   ├── About.tsx
    │   │   ├── AboutStory.tsx
    │   │   ├── Contact.tsx
    │   │   ├── Hero.tsx
    │   │   ├── NFCShowcase.tsx
    │   │   ├── ProfessionalPath.tsx
    │   │   ├── ProjectCaseStudy.tsx
    │   │   ├── Projects.tsx
    │   │   ├── ProjectsArchive.tsx
    │   │   ├── Services.tsx
    │   │   ├── TeamSection.tsx
    │   │   └── WorkGallery.tsx
    │   └── ui/
    │       ├── Button.tsx
    │       ├── CustomCursor.tsx
    │       ├── FloatingHub.tsx
    │       ├── Icons.tsx
    │       ├── LayoutShell.tsx
    │       ├── MagneticButton.tsx
    │       ├── Preloader.tsx
    │       └── StatCounter.tsx
    └── lib/
        ├── data.ts
        ├── projectsData.ts
        └── utils.ts
```

> ملاحظة: لم يتم تضمين مجلدات مثل `.git` و`.next` و`node_modules` في الشجرة لأنها ملفات مولدة أو خاصة بالنظام/الاعتمادات وليست جزءاً من كود المشروع الذي يتم تحريره عادة.

## طريقة تشغيل المشروع

```bash
npm run dev
```

ثم فتح:

```text
http://localhost:3000
```

## سكريبتات المشروع

- `npm run dev`
  تشغيل بيئة التطوير.

- `npm run build`
  بناء نسخة الإنتاج.

- `npm run start`
  تشغيل نسخة الإنتاج بعد البناء.

- `npm run lint`
  تشغيل ESLint.

## ملاحظات مهمة

- المشروع يعتمد بكثافة على `framer-motion`، لذلك أغلب المكونات المهمة هي Client Components وتبدأ بـ `"use client"`.
- المصدر الأهم لتعديل المشاريع هو `src/lib/projectsData.ts`.
- صفحة Eng4You لها تنفيذ خاص مستقل عن قالب المشاريع العام.
- يوجد بعض الملفات/الأقسام غير مركبة حالياً في الصفحة الرئيسية مثل `TeamSection`, `NFCShowcase`, و`Projects`.
- الصور والـ PDF محفوظة محلياً داخل `public`، بينما بعض البيانات القديمة في `src/lib/data.ts` تستخدم صور Unsplash.
