This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

```
LMS
├─ .sanity
│  └─ runtime
│     ├─ app.js
│     └─ index.html
├─ actions
│  └─ createStripeCheckout.ts
├─ app
│  ├─ (admin)
│  │  ├─ layout.tsx
│  │  └─ studio
│  │     └─ [[...tool]]
│  │        └─ page.tsx
│  ├─ (dashboard)
│  │  ├─ dashboard
│  │  │  └─ courses
│  │  │     └─ [courseId]
│  │  │        ├─ layout.tsx
│  │  │        ├─ lessons
│  │  │        │  └─ [lessonId]
│  │  │        │     ├─ loading.tsx
│  │  │        │     └─ page.tsx
│  │  │        ├─ loading.tsx
│  │  │        └─ page.tsx
│  │  ├─ layout.tsx
│  │  └─ loading.tsx
│  ├─ (user)
│  │  ├─ courses
│  │  │  └─ [slug]
│  │  │     ├─ loading.tsx
│  │  │     └─ page.tsx
│  │  ├─ layout.tsx
│  │  ├─ loading.tsx
│  │  ├─ my-courses
│  │  │  ├─ loading.tsx
│  │  │  └─ page.tsx
│  │  ├─ page.tsx
│  │  └─ search
│  │     ├─ courses
│  │     └─ page.tsx
│  ├─ actions
│  │  ├─ completeLessonAction.ts
│  │  ├─ getLessonCompletionStatusAction.ts
│  │  └─ uncompleteLessonAction.ts
│  ├─ api
│  │  ├─ draft-mode
│  │  │  ├─ disable
│  │  │  │  └─ route.ts
│  │  │  └─ enable
│  │  │     └─ route.ts
│  │  └─ stripe
│  │     └─ webhook
│  │        └─ route.ts
│  ├─ favicon.ico
│  ├─ globals.css
│  └─ layout.tsx
├─ components
│  ├─ courseCard.tsx
│  ├─ CourseProgress.tsx
│  ├─ DarkModeToggle.tsx
│  ├─ dashboard
│  │  └─ Sidebar.tsx
│  ├─ DisableDraftMode.tsx
│  ├─ EnrollButton.tsx
│  ├─ Header.tsx
│  ├─ Hero.tsx
│  ├─ LessonCompleteButton.tsx
│  ├─ LoomEmbed.tsx
│  ├─ providers
│  │  └─ SidebarProvider.tsx
│  ├─ SearchInput.tsx
│  ├─ theme-provider.tsx
│  ├─ ui
│  │  ├─ accordion.tsx
│  │  ├─ button.tsx
│  │  ├─ dropdown-menu.tsx
│  │  ├─ input.tsx
│  │  ├─ Loader.tsx
│  │  ├─ progress.tsx
│  │  ├─ scroll-area.tsx
│  │  ├─ separator.tsx
│  │  ├─ sheet.tsx
│  │  ├─ sidebar.tsx
│  │  ├─ skeleton.tsx
│  │  └─ tooltip.tsx
│  └─ VideoPlayer.tsx
├─ components.json
├─ dist
│  ├─ favicon.ico
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ index.html
│  ├─ next.svg
│  ├─ static
│  │  ├─ a9b27193.create-schema.json
│  │  ├─ apple-touch-icon.png
│  │  ├─ browser-4qOkN7-y.js
│  │  ├─ create-manifest.json
│  │  ├─ daeb5654.create-tools.json
│  │  ├─ favicon-192.png
│  │  ├─ favicon-512.png
│  │  ├─ favicon.ico
│  │  ├─ favicon.svg
│  │  ├─ index-D1Cu7fnq.js
│  │  ├─ index2-Di6ifp4a.js
│  │  ├─ index3-DkrX5UW_.js
│  │  ├─ manifest.webmanifest
│  │  ├─ refractor-D8qtZqRZ.js
│  │  ├─ resources-A8cUZL2Y.js
│  │  ├─ resources-C28sbVWl.js
│  │  ├─ resources2-DMKxiyHz.js
│  │  ├─ resources3-C2kIEQiu.js
│  │  ├─ resources4-DOJVmIWF.js
│  │  ├─ resources5-_WtBc7lA.js
│  │  ├─ sanity-Blfnf14O.js
│  │  ├─ SanityVision-j4N8FqvL.js
│  │  ├─ stegaEncodeSourceMap-C2vVGwcR.js
│  │  └─ ViteDevServerStopped-ChXwFskC.js
│  ├─ vercel.svg
│  └─ window.svg
├─ docs
│  └─ .project_structure_ignore
├─ eslint.config.mjs
├─ hooks
│  └─ use-mobile.ts
├─ lib
│  ├─ auth.ts
│  ├─ baseUrl.ts
│  ├─ courseProgress.ts
│  ├─ stripe.ts
│  └─ utils.ts
├─ middleware.ts
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ public
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ README.md
├─ sanity
│  ├─ env.ts
│  ├─ lib
│  │  ├─ adminClient.ts
│  │  ├─ client.ts
│  │  ├─ courses
│  │  │  ├─ getCourseById.ts
│  │  │  ├─ getCoursebySlug.ts
│  │  │  ├─ getCourses.ts
│  │  │  └─ searchCourses.ts
│  │  ├─ image.ts
│  │  ├─ lessons
│  │  │  ├─ completeLessonById.ts
│  │  │  ├─ GetCompletionQueryResult.ts
│  │  │  ├─ getCourseProgress.ts
│  │  │  ├─ getLessonById.ts
│  │  │  ├─ getLessonCompletionStatus.ts
│  │  │  └─ uncompleteLessonById.ts
│  │  ├─ live.ts
│  │  └─ student
│  │     ├─ createEnrollment.ts
│  │     ├─ createStudentIfNotExists.ts
│  │     ├─ getEnrolledCourses.ts
│  │     ├─ getStudentByClerkId.ts
│  │     └─ isEnrolledinCourse.ts
│  ├─ schema.ts
│  ├─ schemaTypes
│  │  ├─ blockContent.ts
│  │  ├─ categoryType.ts
│  │  ├─ courseType.ts
│  │  ├─ enrollmentType.tsx
│  │  ├─ index.ts
│  │  ├─ instructorType.ts
│  │  ├─ lessonCompletionType.tsx
│  │  ├─ lessonType.ts
│  │  ├─ moduleType.ts
│  │  └─ studentType.tsx
│  └─ structure.ts
├─ sanity-typegen.json
├─ sanity.cli.ts
├─ sanity.config.ts
├─ sanity.types.ts
├─ schema.json
├─ tailwind.config.ts
└─ tsconfig.json

```