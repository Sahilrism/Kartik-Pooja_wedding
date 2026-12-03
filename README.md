# Pooja & Kartik's Wedding Invitation

A static Next.js invitation with a photo story, background video and scratch-to-reveal date.

## Run locally

From this folder, run `npm install` once, then `npm run dev` and open <http://localhost:3000>. On Windows PowerShell, use `npm.cmd` if `npm` is blocked by the script execution policy.

## Deploy on Render

1. Push the project to a GitHub repository. Do not upload `node_modules`, `.next`, `.next-dev`, or `out`; `.gitignore` already excludes them.
2. In Render, choose **New > Static Site**, connect the repository, and select its branch.
3. Use **Build Command:** `npm ci && npm run build` and **Publish Directory:** `out`. No start command or port is required for a static site.
4. Deploy. Render provides the public `onrender.com` URL after the build succeeds.

By default, social preview URLs use Render's `RENDER_EXTERNAL_URL`. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` to the full public URL in Render's environment settings and choose **Save, rebuild, and deploy**.

Invitation details are in `src/lib/wedding-config.ts`, and the photo story is configured in `src/components/WeddingInvitation.tsx`. The share button shares the link; it does not collect RSVP responses.
