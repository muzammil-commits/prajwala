import React, { useEffect, useState } from 'react';
import {
  Image as ImageIcon,
  Plus,
  Trash2,
  Edit,
  Save,
  X,
  Upload,
  CheckCircle2,
  Filter,
  Eye,
  Sparkles,
} from 'lucide-react';
import { CmsService } from '../../lib/cmsDataService';
import { GALLERY_CATEGORIES, GalleryItem } from '../../data/pcdsData';
import { getImageDimensions, SUPPORTED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES } from '../../lib/mediaUpload';

export const GalleryManager: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [totalCount, setTotalCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewObjectUrl, setPreviewObjectUrl] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [imageMeta, setImageMeta] = useState<{ width?: number; height?: number; bytes?: number } | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('Old Age Home');
  const [formImage, setFormImage] = useState('');
  const [formCaption, setFormCaption] = useState('');

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await CmsService.getGalleryData();
      setItems(data.items);
      setTotalCount(data.totalCount);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to load gallery from MySQL.');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    setPreviewObjectUrl(null);
    setSelectedFile(null);
    setEditingItem(null);
    setSaveSuccess(null);
    setErrorMsg(null);
    setUploadStatus(null);
  };

  const handleOpenEdit = (item: GalleryItem, isCreating = false) => {
    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    setPreviewObjectUrl(null);
    setSelectedFile(null);
    setIsNew(isCreating);
    setEditingItem(item);
    setFormTitle(item.title);
    setFormCategory(item.category || 'Old Age Home');
    setFormImage(item.image);
    setFormCaption(item.caption || '');
    setImageMeta(null);
    setUploadStatus(null);
    setSaveSuccess(null);
    setErrorMsg(null);
  };

  const handleCreateNew = () => {
    const blank: GalleryItem = {
      id: `gallery-${Date.now()}`,
      title: '',
      category: selectedCategory !== 'All' ? selectedCategory : 'Old Age Home',
      image: '',
      caption: '',
    };
    handleOpenEdit(blank, true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (file.type && !SUPPORTED_IMAGE_TYPES.includes(file.type.toLowerCase())) {
      setErrorMsg(`Unsupported format (${file.type}). Please select JPG, PNG, WebP, GIF, or AVIF.`);
      return;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setErrorMsg(`File is too large (${(file.size / (1024 * 1024)).toFixed(2)} MB). Max allowed is 20 MB.`);
      return;
    }

    if (previewObjectUrl) {
      URL.revokeObjectURL(previewObjectUrl);
    }
    const objUrl = URL.createObjectURL(file);
    setPreviewObjectUrl(objUrl);
    setSelectedFile(file);
    setErrorMsg(null);

    const dims = await getImageDimensions(file);
    setImageMeta({
      width: dims.width,
      height: dims.height,
      bytes: file.size,
    });
    setUploadStatus(
      `Original file ready (${(file.size / 1024).toFixed(0)} KB${
        dims.width && dims.height ? ` • ${dims.width}×${dims.height}px` : ''
      }) — click "${isNew ? 'Save to Gallery' : 'Update & Sync'}" to store untouched bytes in MySQL.`
    );
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    if (!formTitle.trim()) {
      setErrorMsg('Photo Title is required.');
      return;
    }
    if (isNew && !selectedFile && !formImage.trim()) {
      setErrorMsg('Please select a photo file or enter a direct URL.');
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      const formData = new FormData();
      formData.append('title', formTitle.trim());
      formData.append('description', formCaption.trim());
      formData.append('category', formCategory);
      if (selectedFile) {
        formData.append('photo', selectedFile, selectedFile.name);
      } else if (formImage.trim()) {
        formData.append('image', formImage.trim());
      }

      const savedItem = isNew
        ? await CmsService.createGalleryWithFile(formData)
        : await CmsService.updateGalleryWithFile(editingItem!.id, formData);

      setItems((prev) => {
        const exists = prev.some((row) => row.id === savedItem.id);
        return exists
          ? prev.map((row) => (row.id === savedItem.id ? savedItem : row))
          : [savedItem, ...prev];
      });
      if (isNew) {
        setTotalCount((prev) => (prev !== null ? prev + 1 : items.length + 1));
      }

      setSaveSuccess('Saved to MySQL & synced with live website!');
      setTimeout(() => {
        closeModal();
      }, 450);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save item to MySQL.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete photo "${title}" from gallery?`)) return;
    try {
      await CmsService.deleteGalleryItem(id);
      setItems((prev) => prev.filter((row) => row.id !== id));
      setTotalCount((prev) => (prev !== null ? Math.max(0, prev - 1) : null));
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const categories = Array.from(
    new Set(['All', ...GALLERY_CATEGORIES.slice(1), ...items.map((i) => i.category).filter(Boolean)])
  );

  const filteredItems =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-[#078B3B] uppercase tracking-wider mb-1">
            <ImageIcon className="w-4 h-4" />
            <span>Visual Archives & Field Impact</span>
          </div>
          <h1 className="text-2xl font-black text-[#082F70]">
            Photo Gallery Management ({loading ? '...' : totalCount ?? items.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Upload and organize photographs of events, elder care, medical camps, tree plantations, and community support.
          </p>
        </div>

        <button
          onClick={handleCreateNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#078B3B] hover:bg-[#067331] text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload New Photo</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const count =
            cat === 'All'
              ? items.length
              : items.filter((i) => i.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#082F70] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Gallery Items Grid */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
          Loading gallery items...
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 text-slate-500">
          No photos found in "{selectedCategory}". Click "Upload New Photo" to add one.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden flex flex-col group hover:shadow-md transition-all"
            >
              <div className="relative h-40 bg-slate-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-full object-contain bg-slate-50 group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/assets/logo/pcds-logo.png';
                  }}
                />
                <span className="absolute top-2 left-2 bg-[#082F70]/90 text-white text-[9px] font-bold px-2 py-0.5 rounded-full backdrop-blur-xs">
                  {item.category}
                </span>
              </div>

              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-slate-800 text-xs truncate" title={item.title}>
                    {item.title}
                  </h4>
                  {item.caption && (
                    <p className="text-[11px] text-slate-500 truncate mt-0.5" title={item.caption}>
                      {item.caption}
                    </p>
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenEdit(item, false)}
                    className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 cursor-pointer"
                    title="Edit Photo"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                    title="Delete Photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload / Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-[#082F70]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
            <div className="p-5 bg-[#082F70] text-white flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] text-[#36A852] font-black uppercase tracking-wider">
                  {isNew ? 'New Gallery Upload' : 'Edit Gallery Item'}
                </span>
                <h3 className="text-base font-black">
                  {formTitle || 'Photo Details'}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4 overflow-y-auto">
              {saveSuccess && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{saveSuccess}</span>
                </div>
              )}
              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Free Medical Camp - Sangadigunta"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#078B3B]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category *
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#078B3B]"
                >
                  {categories
                    .filter((c) => c !== 'All')
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Image Source (Upload or Direct URL) *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={formImage.startsWith('data:') ? '' : formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder={
                      formImage.startsWith('data:')
                        ? 'Image uploaded (ready to save) — or paste new URL...'
                        : 'Upload an image or paste URL...'
                    }
                    className="flex-1 px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#078B3B]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold cursor-pointer border border-slate-200">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{selectedFile ? 'Change Photo' : 'Choose Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={saving}
                      className="hidden"
                    />
                  </label>
                </div>
                {uploadStatus && (
                  <p className="mt-1.5 text-[11px] font-semibold text-[#078B3B]">
                    {uploadStatus}
                  </p>
                )}
                {(previewObjectUrl || formImage) && (
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-28 w-44 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shrink-0">
                      <img
                        src={previewObjectUrl || formImage}
                        alt="Preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    {imageMeta && (
                      <div className="text-[11px] text-slate-600 space-y-0.5">
                        {imageMeta.width && imageMeta.height ? (
                          <div>
                            Resolution:{' '}
                            <span className="font-bold text-[#082F70]">
                              {imageMeta.width} × {imageMeta.height} px
                            </span>
                          </div>
                        ) : null}
                        {imageMeta.bytes ? (
                          <div>
                            Original Size:{' '}
                            <span className="font-bold text-[#082F70]">
                              {imageMeta.bytes >= 1024 * 1024
                                ? `${(imageMeta.bytes / (1024 * 1024)).toFixed(2)} MB`
                                : `${Math.round(imageMeta.bytes / 1024)} KB`}
                            </span>
                          </div>
                        ) : null}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Optional detail about this event or initiative..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-[#078B3B]"
                />
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#078B3B] hover:bg-[#067331] text-white text-xs font-bold shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : isNew ? 'Save to Gallery' : 'Update & Sync'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
