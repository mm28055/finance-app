-- Saved digests of the owner's investing newsletters (Filings panel, Newsletters tab; signed-in only).
CREATE TABLE "NewsletterDigest" (
    "id" TEXT NOT NULL,
    "periodFrom" DATE NOT NULL,
    "periodTo" DATE NOT NULL,
    "data" JSONB NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "NewsletterDigest_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "NewsletterDigest_periodTo_key" ON "NewsletterDigest"("periodTo");
-- Private: closed to Supabase's public API. The site reads it over its own database connection.
ALTER TABLE "NewsletterDigest" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "NewsletterDigest" FROM anon, authenticated;
