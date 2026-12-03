import React, { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Upload,
  Eye,
  CheckCircle2,
  Globe,
  EyeOff,
  Archive,
  Search,
  History,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import {
  CmsService,
  ContentAuditLog,
  ContentStatus,
  SectionContentRecord,
  WEBSITE_SECTION_DEFINITIONS,
} from '../../lib/cmsDataService';
import { uploadToCloudinary } from '../../lib/cloudinary';
import { useAdminAuth } from '../AdminAuthContext';

const STATUS_BADGE: Record<ContentStatus, { label: string; cls: string }> = {
  draft: { label: 'Draft', cls: 'bg-amber-100 text-amber-800 border-amber-200' },
  published: { label: 'Published', cls: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  unpublished: { label: 'Unpublished', cls: 'bg-slate-200 text-slate-700 border-slate-300' },
  archived: { label: 'Archived', cls: 'bg-purple-100 text-purple-800 border-purple-200' },
};

const PAGE_SIZE = 8;

export const SectionContentManager: React.FC = () => {
  const { user } = useAdminAuth();
  const actorEmail = user?.email || 'admin@prajwala.org';

  const [records, setRecords] = useState<SectionContentRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<ContentAuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [sectionFilter, setSectionFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ContentStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);

  const [editing, setEditing] = useState<Partial<SectionContentRecord> | null>(null);
  const [previewItem, setPreviewItem] = useState<SectionContentRecord | null>(null);
  const [showAuditModal, setShowAuditModal] = useState(false);

  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [items, logs] = await Promise.all([
        CmsService.getSectionContents(),
        CmsService.getContentAuditLogs(),
      ]);
      setRecords(items);
      setAuditLogs(logs);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load dynamic sections.');
    } finally {
      setLoading(false);
    }
  };

  const notifySuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleOpenNew = () => {
    const def = WEBSITE_SECTION_DEFINITIONS[0];
    setErrorMsg(null);
    setEditing({
      section_id: def.id,
      section_name: def.name,
      section_slug: def.slug,
      title: '',
      subtitle: '',
      description: '',
      image_url: '',
      cloudinary_public_id: '',
      image_alt: '',
      gallery_urls: [],
      button_text: '',
      button_url: '',
      seo_title: '',
      seo_description: '',
      display_order: records.length + 1,
      is_enabled: true,
      status: 'draft',
    });
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    isGallery = false
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image size must be 10 MB or less.');
      return;
    }

    setUploading(true);
    setErrorMsg(null);
    try {
      const folder = `website/${editing.section_slug || 'general'}`;
      const res = await uploadToCloudinary(file, folder);
      if (isGallery) {
        setEditing({
          ...editing,
          gallery_urls: [...(editing.gallery_urls || []), res.secure_url],
        });
      } else {
        setEditing({
          ...editing,
          image_url: res.secure_url,
          cloudinary_public_id: res.public_id,
          image_alt: editing.image_alt || editing.title || file.name,
        });
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleSaveDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title?.trim() || !editing.section_slug) {
      setErrorMsg('Section and Content Title are required.');
      return;
    }
    setErrorMsg(null);
    try {
      await CmsService.saveSectionDraft(
        {
          ...editing,
          section_slug: editing.section_slug,
          section_name: editing.section_name || editing.section_slug,
          title: editing.title.trim(),
        },
        actorEmail
      );
      setEditing(null);
      await loadData();
      notifySuccess('Draft saved! Click "Publish" when ready to make it live.');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save draft.');
    }
  };

  const handleStatusChange = async (
    item: SectionContentRecord,
    nextStatus: ContentStatus
  ) => {
    if (
      nextStatus === 'published' &&
      !window.confirm(`Publish "${item.title}" to the live public website?`)
    ) {
      return;
    }
    try {
      await CmsService.updateSectionStatus(item.id, nextStatus, actorEmail);
      await loadData();
      notifySuccess(`"${item.title}" marked as ${nextStatus}.`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to update status.');
    }
  };

  const handleDelete = async (item: SectionContentRecord) => {
    if (!window.confirm(`Permanently delete "${item.title}"? This cannot be undone.`)) {
      return;
    }
    try {
      await CmsService.deleteSectionContent(item.id, actorEmail);
      await loadData();
      notifySuccess(`Deleted "${item.title}".`);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to delete item.');
    }
  };

  const filtered = useMemo(() => {
    return records.filter((r) => {
      if (sectionFilter !== 'all' && r.section_slug !== sectionFilter) return false;
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          r.title.toLowerCase().includes(q) ||
          r.section_name.toLowerCase().includes(q) ||
          (r.description || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [records, sectionFilter, statusFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const counts = useMemo(
    () => ({
      total: records.length,
      published: records.filter((r) => r.status === 'published').length,
      draft: records.filter((r) => r.status === 'draft').length,
      unpublished: records.filter(
        (r) => r.status === 'unpublished' || r.status === 'archived'
      ).length,
    }),
    [records]
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078B3B] uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Draft / Publish Versioning Workflow</span>
          </div>
          <h1 className="text-2xl font-black text-[#082F70]">
            Dynamic Sections CMS
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage section content with Draft, Preview, Publish, Unpublish, and Archive controls. Only Published &amp; Enabled items appear on the main website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAuditModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#082F70] text-xs font-bold cursor-pointer"
          >
            <History className="w-4 h-4" />
            <span>Audit Logs ({auditLogs.length})</span>
          </button>
          <button
            type="button"
            onClick={handleOpenNew}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#078B3B] hover:bg-[#067331] text-white text-xs sm:text-sm font-extrabold shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Section Content</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-[#082F70]">{counts.total}</div>
          <div className="text-xs font-bold text-slate-500">Total Content Items</div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 shadow-xs">
          <div className="text-2xl font-black text-emerald-700">{counts.published}</div>
          <div className="text-xs font-bold text-emerald-800">Published (Live)</div>
        </div>
        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 shadow-xs">
          <div className="text-2xl font-black text-amber-700">{counts.draft}</div>
          <div className="text-xs font-bold text-amber-800">Drafts (Hidden)</div>
        </div>
        <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-2xl font-black text-slate-700">{counts.unpublished}</div>
          <div className="text-xs font-bold text-slate-600">Unpublished / Archived</div>
        </div>
      </div>

      {successMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search by title, section, or description..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
          />
        </div>
        <select
          value={sectionFilter}
          onChange={(e) => {
            setSectionFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#082F70]"
        >
          <option value="all">All Website Sections</option>
          {WEBSITE_SECTION_DEFINITIONS.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as 'all' | ContentStatus);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-[#082F70]"
        >
          <option value="all">All Statuses</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="unpublished">Unpublished</option>
          <option value="archived">Archived</option>
        </select>
      </div>

      {/* Content List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-xs text-slate-500">Loading section contents...</div>
        ) : paged.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-bold text-[#082F70]">No section content records yet.</p>
            <p className="text-xs text-slate-500">
              Click &ldquo;Add Section Content&rdquo; to create a Draft, preview it, and publish to the main website.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {paged.map((item) => {
              const badge = STATUS_BADGE[item.status] || STATUS_BADGE.draft;
              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/70"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.image_alt || item.title}
                        className="w-20 h-16 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-100"
                      />
                    ) : (
                      <div className="w-20 h-16 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] text-slate-400 shrink-0">
                        No Image
                      </div>
                    )}
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-[#0753A6]">
                          {item.section_name}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.cls}`}>
                          {badge.label}
                        </span>
                        {!item.is_enabled && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-700">
                            Disabled
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-sm text-[#082F70] truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {item.subtitle || item.description || 'No description'}
                      </p>
                      <div className="text-[10px] text-slate-400">
                        Updated: {new Date(item.updated_at).toLocaleString()} by {item.updated_by || 'admin'}
                        {item.published_at && ` • Published: ${new Date(item.published_at).toLocaleDateString()}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(item)}
                      className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {item.status !== 'published' ? (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item, 'published')}
                        className="px-2.5 py-1.5 rounded-lg bg-[#078B3B] hover:bg-[#067331] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Publish</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item, 'unpublished')}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Unpublish</span>
                      </button>
                    )}
                    {item.status !== 'archived' && (
                      <button
                        type="button"
                        onClick={() => handleStatusChange(item, 'archived')}
                        className="p-1.5 rounded-lg text-purple-600 hover:bg-purple-50 cursor-pointer"
                        title="Archive"
                      >
                        <Archive className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <span className="text-slate-500">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-50"
              >
                Prev
              </button>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-lg border border-slate-200 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Draft Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-[#082F70]/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 my-8">
            <div className="p-5 bg-[#082F70] text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">
                {editing.id ? 'Edit Section Content (Saves as Draft)' : 'New Section Content (Draft)'}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1 rounded-lg text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDraft} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Website Section *
                  </label>
                  <select
                    value={editing.section_slug || ''}
                    onChange={(e) => {
                      const def = WEBSITE_SECTION_DEFINITIONS.find(
                        (d) => d.slug === e.target.value
                      );
                      setEditing({
                        ...editing,
                        section_id: def?.id || e.target.value,
                        section_name: def?.name || e.target.value,
                        section_slug: e.target.value,
                      });
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                  >
                    {WEBSITE_SECTION_DEFINITIONS.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={editing.display_order ?? 1}
                      onChange={(e) =>
                        setEditing({ ...editing, display_order: Number(e.target.value) || 0 })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={editing.is_enabled ?? true}
                        onChange={(e) =>
                          setEditing({ ...editing, is_enabled: e.target.checked })
                        }
                      />
                      <span>Section Enabled</span>
                    </label>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Content Title *
                </label>
                <input
                  type="text"
                  value={editing.title || ''}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={editing.subtitle || ''}
                  onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary Image URL / Upload
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editing.image_url || ''}
                      onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                      placeholder="https://... or /assets/..."
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                    <label className="px-3 py-2 bg-slate-100 rounded-xl text-xs font-bold cursor-pointer inline-flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploading ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(e, false)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Image Alt Text
                  </label>
                  <input
                    type="text"
                    value={editing.image_alt || ''}
                    onChange={(e) => setEditing({ ...editing, image_alt: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              {editing.image_url && (
                <div className="h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                  <img
                    src={editing.image_url}
                    alt={editing.image_alt || 'Preview'}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Button Text
                  </label>
                  <input
                    type="text"
                    value={editing.button_text || ''}
                    onChange={(e) => setEditing({ ...editing, button_text: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Button URL
                  </label>
                  <input
                    type="text"
                    value={editing.button_url || ''}
                    onChange={(e) => setEditing({ ...editing, button_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    SEO Title
                  </label>
                  <input
                    type="text"
                    value={editing.seo_title || ''}
                    onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    SEO Description
                  </label>
                  <input
                    type="text"
                    value={editing.seo_description || ''}
                    onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div className="pt-3 border-t flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#082F70] text-white text-xs font-bold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Draft</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-[#082F70]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-200">
            <div className="p-4 bg-[#082F70] text-white flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider">
                Pre-Publish Preview • {previewItem.section_name}
              </span>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="p-1 text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {previewItem.image_url && (
                <img
                  src={previewItem.image_url}
                  alt={previewItem.image_alt || previewItem.title}
                  className="w-full max-h-64 object-contain rounded-2xl border border-slate-200 bg-slate-50"
                />
              )}
              <h3 className="text-xl font-black text-[#082F70]">{previewItem.title}</h3>
              {previewItem.subtitle && (
                <p className="text-sm font-semibold text-[#078B3B]">{previewItem.subtitle}</p>
              )}
              {previewItem.description && (
                <p className="text-sm text-slate-600 leading-relaxed">{previewItem.description}</p>
              )}
              {previewItem.button_text && (
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#082F70] text-white text-xs font-bold">
                  <span>{previewItem.button_text}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Audit Logs Modal */}
      {showAuditModal && (
        <div className="fixed inset-0 z-50 bg-[#082F70]/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200">
            <div className="p-4 bg-[#082F70] text-white flex items-center justify-between">
              <span className="text-sm font-bold">Content Publishing Audit Logs</span>
              <button
                type="button"
                onClick={() => setShowAuditModal(false)}
                className="p-1 text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto divide-y divide-slate-100 p-4 text-xs">
              {auditLogs.length === 0 ? (
                <p className="text-center text-slate-500 py-8">No audit logs recorded yet.</p>
              ) : (
                auditLogs.map((log) => (
                  <div key={log.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-bold text-[#082F70] uppercase mr-2">{log.action}</span>
                      <span className="text-slate-600">{log.details}</span>
                    </div>
                    <div className="text-right text-[10px] text-slate-400 shrink-0">
                      <div>{log.actor_email}</div>
                      <div>{new Date(log.created_at).toLocaleString()}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
