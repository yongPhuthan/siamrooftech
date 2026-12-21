# Existing Public Client Boundaries

This inventory records public client boundaries that predate the theme migration. Keep each boundary limited to its current interaction or tracking purpose; visual changes alone do not justify a new client component. Admin code is outside this inventory.

`src/components/site/Navigation.tsx` owns the responsive menu, service navigation visibility and collapsible section navigation with scroll state. On the two awning services, `ProjectGallery.tsx` filters server-rendered project cards and opens the existing photo dialog with thumbnails. The public LINE/contact area owns lead attribution and the fixed contact actions. Project and gallery features own filtering, media navigation, and before/after interaction. Portfolio CTA, attribution, and route loading components retain their existing browser event behavior. Unused legacy components remain recorded until their consumers are removed or the components are deleted.

The exact files currently carrying a `use client` directive are:

- `src/components/site/Navigation.tsx`
- `src/features/line-contact/LineLeadCapture.tsx`
- `src/features/line-contact/LineButtonsLayout.tsx`
- `src/features/line-contact/lead-intake.ts`
- `src/app/components/SiteFooter.tsx`
- `src/app/components/portfolio/PortfolioWithFilters.tsx`
- `src/app/components/AttributionCapture.tsx`
- `src/app/components/section/PortfolioCTA.tsx`
- `src/app/components/section/ImageGalleryModal.tsx`
- `src/app/components/portfolio/PortfolioSearchFilters.tsx`
- `src/app/components/ui/BeforeAfterSlider.tsx`
- `src/app/components/ui/ContactForm.tsx` (no current consumers)
- `src/app/components/TrackedContactLink.tsx`
- `src/app/components/portfolio/PortfolioImageGallery.tsx` (no current consumers)
- `src/app/components/portfolio/PortfolioFilters.tsx`
- `src/app/components/providers/RouteLoadingProvider.tsx`
- `src/app/components/portfolio/PortfolioProvider.tsx`
- `src/app/components/portfolio/PortfolioCard.tsx`
- `src/app/components/portfolio/PortfolioGrid.tsx` (no current consumers)
- `src/app/components/portfolio/BeforeAfterGallery.tsx` (no current consumers)
- `src/app/components/projects/ProjectGallery.tsx`
- `src/app/components/projects/ProjectVideos.tsx`

CRM attribution update (2026-10-17): `src/features/line-contact/LineLeadCapture.tsx`
retains its existing boundary under Suspense. It snapshots current URL parameters
only on the shared Ads landing registry, expires that page session after 30
minutes, and never blocks native navigation. General-site analytics remain owned
by AttributionCapture; they no longer create CRM clicks globally. CRM review and
history components are private admin client surfaces, not public page boundaries.
