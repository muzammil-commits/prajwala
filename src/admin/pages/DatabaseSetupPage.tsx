import React, { useEffect, useState } from 'react';
import {
  Database,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Server,
} from 'lucide-react';
import { CmsService } from '../../lib/cmsDataService';

export const DatabaseSetupPage: React.FC = () => {
  const [status, setStatus] = useState<{
    ok: boolean;
    message: string;
    counts?: Record<string, number>;
  } | null>(null);
  const [checking, setChecking] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState<string | null>(null);

  const checkHealth = async () => {
    setChecking(true);
    try {
      const res = await CmsService.checkDatabaseHealth();
      setStatus(res);
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  const handleSeed = async (dryRun = false) => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await CmsService.seedDatabase(dryRun);
      setSeedMessage(res.message);
      await checkHealth();
    } catch (err: any) {
      setSeedMessage(err?.message || 'Seed failed.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#078B3B] uppercase tracking-wider mb-1">
          <Database className="w-4 h-4" />
          <span>MySQL + Prisma ORM Administration</span>
        </div>
        <h1 className="text-2xl font-black text-[#082F70]">
          Database Health &amp; Initial Seed
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Verify your MySQL connection via Prisma ORM and backfill all canonical Prajwala Society records and raw-byte media assets.
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div
              className={`p-3 rounded-xl ${
                status?.ok ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
              }`}
            >
              {status?.ok ? (
                <CheckCircle2 className="w-6 h-6" />
              ) : (
                <AlertTriangle className="w-6 h-6" />
              )}
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#082F70]">
                {checking
                  ? 'Checking MySQL connection...'
                  : status?.ok
                  ? 'MySQL + Prisma ORM Connected'
                  : 'MySQL Connection Unavailable'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {status?.message || 'Waiting for /api/health...'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={checkHealth}
            disabled={checking}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#082F70] text-xs font-bold cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${checking ? 'animate-spin' : ''}`} />
            <span>Re-check Health</span>
          </button>
        </div>

        {status?.counts && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {Object.entries(status.counts).map(([key, count]) => (
              <div
                key={key}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <div className="text-[11px] font-semibold text-slate-500 capitalize">
                  {key.replace(/([A-Z])/g, ' $1')}
                </div>
                <div className="text-xl font-black text-[#082F70] mt-0.5">{count}</div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => handleSeed(true)}
            disabled={seeding}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#082F70] text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            <Server className="w-4 h-4" />
            <span>Dry-Run Inspection</span>
          </button>
          <button
            type="button"
            onClick={() => handleSeed(false)}
            disabled={seeding}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#078B3B] hover:bg-[#067331] text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-50"
          >
            <Database className="w-4 h-4" />
            <span>{seeding ? 'Seeding MySQL...' : 'Seed / Backfill All Past Data'}</span>
          </button>
        </div>

        {seedMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
            {seedMessage}
          </div>
        )}
      </div>
    </div>
  );
};
