import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Edit,
  Save,
  X,
  CheckCircle2,
  TrendingUp,
  Award,
  Users,
  Heart,
  Shield,
  Activity,
  Trees,
  Plus,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import { CmsService } from '../../lib/cmsDataService';
import { IMPACT_METRICS, ImpactMetric } from '../../data/pcdsData';

const ICON_OPTIONS = ['Users', 'Award', 'Heart', 'Shield', 'Activity', 'Trees', 'TrendingUp'];

export const ImpactStatsManager: React.FC = () => {
  const [metrics, setMetrics] = useState<ImpactMetric[]>(IMPACT_METRICS);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [editingItem, setEditingItem] = useState<ImpactMetric | null>(null);
  const [isNewItem, setIsNewItem] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const data = await CmsService.getImpactMetrics();
      setMetrics(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddNew = () => {
    const existingIds = new Set(metrics.map((m) => m.id));
    let nextNum = metrics.length + 1;
    while (existingIds.has(String(nextNum).padStart(2, '0'))) {
      nextNum += 1;
    }
    setIsNewItem(true);
    setSaveError(null);
    setSaveSuccess(null);
    setEditingItem({
      id: String(nextNum).padStart(2, '0'),
      number: 0,
      suffix: '+',
      label: '',
      detail: '',
      iconName: 'Award',
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || saving) return;
    setSaving(true);
    setSaveError(null);
    try {
      await CmsService.saveImpactMetric(editingItem);
      setSaveSuccess(
        isNewItem
          ? `Metric "${editingItem.label}" added!`
          : `Metric "${editingItem.label}" updated!`
      );
      await loadMetrics();
      setTimeout(() => {
        setEditingItem(null);
        setIsNewItem(false);
        setSaveSuccess(null);
      }, 600);
    } catch (err: any) {
      setSaveError(err?.message || 'Failed to save metric. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, label: string) => {
    if (!window.confirm(`Delete impact metric "${label}"? You can restore past metrics anytime.`)) {
      return;
    }
    try {
      await CmsService.deleteImpactMetric(id);
      await loadMetrics();
    } catch (err: any) {
      alert(err?.message || 'Failed to delete metric.');
    }
  };

  const handleRestoreDefaults = async () => {
    if (
      !window.confirm(
        'Restore all 13 past Impact Statistics? This will bring back any deleted past metrics and reset default counters.'
      )
    ) {
      return;
    }
    setRestoring(true);
    try {
      await CmsService.restoreDefaultImpactMetrics();
      await loadMetrics();
    } catch (err: any) {
      alert(err?.message || 'Failed to restore past metrics.');
    } finally {
      setRestoring(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078B3B] uppercase tracking-wider mb-1">
            <BarChart3 className="w-4 h-4" />
            <span>Verifiable Social Impact Indicators</span>
          </div>
          <h1 className="text-2xl font-black text-[#082F70]">
            Impact Statistics Management ({metrics.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Edit, delete, add new, or restore the verified metric counters displayed across the homepage and impact reports.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleRestoreDefaults}
            disabled={restoring}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[#082F70] font-bold text-xs transition-all cursor-pointer disabled:opacity-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{restoring ? 'Restoring...' : 'Restore Past Data'}</span>
          </button>
          <button
            type="button"
            onClick={handleAddNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#078B3B] hover:bg-[#05702F] text-white font-bold text-xs shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Metric</span>
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div
            key={m.id}
            className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs flex flex-col justify-between hover:shadow-md transition-all group"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  ID #{m.id}
                </span>
                <span className="p-2 rounded-xl bg-[#EDF8EF] text-[#078B3B]">
                  <TrendingUp className="w-4 h-4" />
                </span>
              </div>

              <div className="mt-3">
                <div className="text-3xl font-black text-[#082F70] tracking-tight">
                  {m.number}
                  <span className="text-[#078B3B]">{m.suffix}</span>
                </div>
                <h4 className="font-extrabold text-slate-800 text-sm mt-1">
                  {m.label}
                </h4>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  {m.detail}
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-mono">
                icon: {m.iconName}
              </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => {
                      setIsNewItem(false);
                      setSaveError(null);
                      setSaveSuccess(null);
                      setEditingItem({ ...m });
                    }}
                    className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 cursor-pointer"
                    title="Edit Metric"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(m.id, m.label)}
                    className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                    title="Delete Metric"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Edit / Add Modal */}
        {editingItem && (
          <div className="fixed inset-0 z-50 bg-[#082F70]/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
              <div className="p-5 bg-[#082F70] text-white flex items-center justify-between">
                <h3 className="font-bold text-sm">
                  {isNewItem ? 'Add New Impact Metric' : 'Edit Impact Metric'}
                </h3>
                <button
                  onClick={() => {
                    setEditingItem(null);
                    setIsNewItem(false);
                    setSaveError(null);
                  }}
                  className="p-1 rounded-lg text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-5 space-y-3">
                {saveSuccess && (
                  <div className="p-2.5 bg-emerald-50 text-emerald-800 text-xs rounded-xl flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{saveSuccess}</span>
                  </div>
                )}
                {saveError && (
                  <div className="p-2.5 bg-rose-50 text-rose-800 text-xs rounded-xl">
                    {saveError}
                  </div>
                )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Number *
                  </label>
                  <input
                    type="number"
                    value={editingItem.number}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        number: Number(e.target.value) || 0,
                      })
                    }
                    placeholder="e.g. 5000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Suffix
                  </label>
                  <input
                    type="text"
                    value={editingItem.suffix}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, suffix: e.target.value })
                    }
                    placeholder="e.g. +"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Metric Label *
                </label>
                <input
                  type="text"
                  value={editingItem.label}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, label: e.target.value })
                  }
                  placeholder="e.g. Elderly & Vulnerable Supported"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Supporting Detail / Description
                </label>
                <textarea
                  rows={2}
                  value={editingItem.detail}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, detail: e.target.value })
                  }
                  placeholder="Brief context..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Icon Style
                  </label>
                  <select
                    value={editingItem.iconName}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, iconName: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    {ICON_OPTIONS.map((icon) => (
                      <option key={icon} value={icon}>
                        {icon}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-3 border-t flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingItem(null);
                      setIsNewItem(false);
                      setSaveError(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 rounded-xl bg-[#078B3B] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                  >
                    {saving ? 'Saving...' : 'Save Metric'}
                  </button>
                </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
