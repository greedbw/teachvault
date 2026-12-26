# TeachVault — First Interface Prototype

This is the first frontend prototype for TeachVault, a teacher resource-sharing platform starting in Botswana.

## Run it
Open `index.html` in a modern browser. For best results, serve the folder using a local static server.

## Included in this prototype
- Responsive, mobile-first library interface
- Sample resource cards
- Search and filters (level, subject, resource type, year)
- Resource detail dialog
- Upload form with PDF, Word and image file selection
- Login dialog placeholder
- PWA manifest

## Important: prototype limitations
This version is frontend-only. The sample papers are demonstration listings, not real files. Upload, login, reporting and download actions are placeholders. Nothing is uploaded to a server and no user accounts are created.

## Next development milestone
Connect Supabase:
1. Create teacher accounts and authentication.
2. Create resource metadata tables and access policies.
3. Configure private/public document storage and safe upload validation.
4. Add real upload, download and report workflows.
5. Add moderation and copyright takedown tools.

## Suggested production safeguards
- Restrict uploads to authenticated users.
- Enforce file size and MIME/type validation on the server.
- Scan uploaded files before making them downloadable.
- Use row-level security and storage policies.
- Provide reporting, moderation and copyright removal processes.
