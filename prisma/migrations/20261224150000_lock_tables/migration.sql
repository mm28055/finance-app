-- Close every table to Supabase's public API (roles anon and authenticated). The site and the jobs
-- connect as postgres, which owns the tables and is not affected; storage uses the service role.
-- Supabase opens each NEW table to those roles, so every new table needs these two lines as well.
ALTER TABLE "Analysis" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Analysis" FROM anon, authenticated;
ALTER TABLE "Company" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Company" FROM anon, authenticated;
ALTER TABLE "CompanyTag" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "CompanyTag" FROM anon, authenticated;
ALTER TABLE "Financials" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Financials" FROM anon, authenticated;
ALTER TABLE "Note" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Note" FROM anon, authenticated;
ALTER TABLE "Quarter" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Quarter" FROM anon, authenticated;
ALTER TABLE "SectorChat" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "SectorChat" FROM anon, authenticated;
ALTER TABLE "ShareholdingQuarter" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "ShareholdingQuarter" FROM anon, authenticated;
ALTER TABLE "SiteVisit" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "SiteVisit" FROM anon, authenticated;
ALTER TABLE "SyncJob" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "SyncJob" FROM anon, authenticated;
ALTER TABLE "SyncLog" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "SyncLog" FROM anon, authenticated;
ALTER TABLE "SystemConfig" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "SystemConfig" FROM anon, authenticated;
ALTER TABLE "Transcript" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "Transcript" FROM anon, authenticated;
ALTER TABLE "TranscriptChunk" ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON "TranscriptChunk" FROM anon, authenticated;
