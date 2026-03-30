import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCmsSite } from '../context/useCmsSite';
import { cloneContent, CMS_SECTION_KEYS, createDefaultSiteContent } from '../lib/cmsSections';
import {
  claimAdminAccess,
  currentUserIsAdmin,
  deleteClientFeedback,
  ensureCmsSections,
  fetchClientFeedbacks,
  fetchLeadSubmissions,
  getAuthenticatedUser,
  hasAdminUsers,
  saveCmsSection,
  signInAdmin,
  signOutAdmin,
  subscribeToAuthChanges,
  updateClientFeedback,
  updateLeadSubmission,
  uploadCmsAsset,
} from '../lib/supabaseCms';

/* ─── Fonts ───────────────────────────────────────────────────── */
const SYNE  = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };

/* ─── Constants ───────────────────────────────────────────────── */
const DEFAULT_TEMPLATE    = createDefaultSiteContent();
const LEADS_VIEW_KEY      = '__leads__';
const FEEDBACKS_VIEW_KEY  = '__feedbacks__';
const LEAD_STATUSES       = ['new', 'contacted', 'qualified', 'won', 'lost'];

const SECTION_ICONS = {
  hero:         '🏠',
  navbar:       '🧭',
  about:        '👤',
  services:     '⚙️',
  portfolio:    '🎨',
  blog:         '📝',
  testimonials: '💬',
  contact:      '📩',
  footer:       '📦',
  seo:          '🔍',
};

const STATUS_COLORS = {
  new:        { bg: 'rgba(59,130,246,0.18)',  border: 'rgba(59,130,246,0.32)',  text: '#93c5fd' },
  contacted:  { bg: 'rgba(234,179,8,0.18)',   border: 'rgba(234,179,8,0.32)',   text: '#fde047' },
  qualified:  { bg: 'rgba(168,85,247,0.18)',  border: 'rgba(168,85,247,0.32)',  text: '#d8b4fe' },
  won:        { bg: 'rgba(0,230,118,0.18)',   border: 'rgba(0,230,118,0.32)',   text: '#86efac' },
  lost:       { bg: 'rgba(239,68,68,0.18)',   border: 'rgba(239,68,68,0.32)',   text: '#fca5a5' },
};

/* ─── Helpers ─────────────────────────────────────────────────── */
function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function humanizeKey(value) {
  return String(value)
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function createEmptyValue(template) {
  if (Array.isArray(template))    return [];
  if (isPlainObject(template))    return Object.fromEntries(Object.entries(template).map(([k, v]) => [k, createEmptyValue(v)]));
  if (typeof template === 'number')  return 0;
  if (typeof template === 'boolean') return false;
  return '';
}

function shouldUseTextarea(fieldKey, value) {
  const key = String(fieldKey).toLowerCase();
  return (
    value.length > 90 ||
    ['description','desc','excerpt','quote','paragraph','heading','message','helper','title','accent','keywords','brief','text'].some((t) => key.includes(t))
  );
}

function isImageField(fieldKey) {
  return ['img','image','background'].some((t) => String(fieldKey).toLowerCase().includes(t));
}

function formatLeadDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

/* ─── Design Tokens ───────────────────────────────────────────── */
const T = {
  bg:      '#060608',
  surface: 'rgba(255,255,255,0.03)',
  border:  'rgba(255,255,255,0.08)',
  borderHover: 'rgba(255,255,255,0.16)',
  accent:  '#00E676',
  accentBg:'rgba(0,230,118,0.14)',
  muted:   '#6f6f6f',
  subtle:  '#9a9a9a',
  text:    '#f0f0f0',
  radius:  '20px',
  radiusSm:'12px',
};

/* ─── Primitive UI ────────────────────────────────────────────── */
function Card({ children, style = {} }) {
  return (
    <div style={{ background: T.surface, border: `1px solid ${T.border}`, borderRadius: T.radius, ...style }}>
      {children}
    </div>
  );
}

function Label({ children, muted = false, style = {} }) {
  return (
    <p style={{ ...INTER, margin: 0, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: muted ? T.muted : '#8f8f8f', ...style }}>
      {children}
    </p>
  );
}

function Divider() {
  return <div style={{ height: '1px', background: T.border, borderRadius: '99px' }} />;
}

function Badge({ status }) {
  const c = STATUS_COLORS[status] ?? STATUS_COLORS.new;
  return (
    <span style={{ ...INTER, fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '999px', background: c.bg, border: `1px solid ${c.border}`, color: c.text }}>
      {humanizeKey(status)}
    </span>
  );
}

const btnBase = { ...INTER, cursor: 'pointer', borderRadius: '999px', fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', transition: 'opacity 0.15s, background 0.15s', outline: 'none' };

const secondaryButtonStyle = { ...btnBase, padding: '11px 18px', border: `1px solid rgba(255,255,255,0.14)`, backgroundColor: 'rgba(255,255,255,0.07)', color: T.text };
const primaryButtonStyle   = { ...btnBase, padding: '11px 20px', border: `1px solid ${T.accent}`,          backgroundColor: T.accentBg, color: T.accent };
const ghostButtonStyle     = { ...btnBase, padding: '9px 14px',  border: `1px solid rgba(255,255,255,0.1)`,backgroundColor: 'transparent',             color: '#c0c0c0' };
const dangerButtonStyle    = { ...ghostButtonStyle, border: '1px solid rgba(255,100,100,0.22)', color: '#ff8a80' };

/* ─── FieldFrame ──────────────────────────────────────────────── */
function FieldFrame({ label, children, hint }) {
  return (
    <div style={{ display: 'grid', gap: '10px' }}>
      <div style={{ display: 'grid', gap: '4px' }}>
        <label style={{ ...INTER, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#b0b0b0' }}>{label}</label>
        {hint && <p style={{ ...INTER, margin: 0, fontSize: '12px', lineHeight: 1.6, color: T.muted }}>{hint}</p>}
      </div>
      {children}
    </div>
  );
}

/* ─── TextInput ───────────────────────────────────────────────── */
function TextInput({ value, onChange, multiline = false, type = 'text', placeholder = '' }) {
  const base = { width: '100%', borderRadius: '14px', border: `1px solid ${T.border}`, backgroundColor: 'rgba(255,255,255,0.04)', color: T.text, padding: multiline ? '14px 16px' : '12px 16px', outline: 'none', ...INTER, fontSize: '14px', lineHeight: 1.7, boxSizing: 'border-box', transition: 'border-color 0.15s' };

  const [focused, setFocused] = useState(false);
  const borderStyle = focused ? { border: `1px solid rgba(0,230,118,0.4)` } : {};

  if (multiline) {
    return (
      <textarea
        rows={5}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{ ...base, ...borderStyle, resize: 'vertical', minHeight: '110px' }}
      />
    );
  }

  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={{ ...base, ...borderStyle }}
    />
  );
}

/* ─── ToggleSwitch ────────────────────────────────────────────── */
function ToggleSwitch({ value, onChange, label }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      aria-label={`Toggle ${label}`}
      style={{ ...INTER, display: 'flex', alignItems: 'center', gap: '12px', width: 'fit-content', background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: T.text }}
    >
      <span style={{ position: 'relative', display: 'inline-flex', width: '44px', height: '24px', borderRadius: '999px', background: value ? T.accentBg : 'rgba(255,255,255,0.06)', border: `1px solid ${value ? T.accent : T.border}`, transition: 'background 0.2s, border 0.2s', flexShrink: 0 }}>
        <span style={{ position: 'absolute', top: '3px', left: value ? '22px' : '3px', width: '16px', height: '16px', borderRadius: '50%', background: value ? T.accent : '#4c4c4c', transition: 'left 0.2s, background 0.2s' }} />
      </span>
      <span style={{ ...INTER, fontSize: '13px', color: value ? T.accent : T.subtle }}>
        {value ? 'Enabled' : 'Disabled'}
      </span>
    </button>
  );
}

/* ─── CollapsibleArrayItem ────────────────────────────────────── */
function CollapsibleArrayItem({ label, index, item, itemTemplate, path, value, onChange, onUpload, uploadingByPath, depth }) {
  const [open, setOpen] = useState(false);
  const pathKey = [...path, index].join('.');

  /* derive a short summary from the item for the collapsed header */
  const summary = isPlainObject(item)
    ? (item.title || item.name || item.heading || item.label || null)
    : typeof item === 'string' ? item : null;

  return (
    <Card style={{ padding: '0', overflow: 'hidden' }}>
      {/* ── header / toggle ── */}
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        style={{
          width: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'none',
          border: 'none',
          padding: '14px 16px',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ ...INTER, fontSize: '13px', color: T.muted, transition: 'transform 0.2s', display: 'inline-block', transform: open ? 'rotate(90deg)' : 'rotate(0deg)' }}>▶</span>
          <Label style={{ margin: 0 }}>{label} {index + 1}</Label>
          {!open && summary && (
            <span style={{ ...INTER, fontSize: '12px', color: T.subtle, fontStyle: 'italic', marginLeft: '4px' }}>— {summary}</span>
          )}
        </span>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }} onClick={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => { if (index === 0) return; const n = [...value]; [n[index-1], n[index]] = [n[index], n[index-1]]; onChange(n); }} style={ghostButtonStyle} disabled={index === 0}>↑ Up</button>
          <button type="button" onClick={() => { if (index === value.length - 1) return; const n = [...value]; [n[index+1], n[index]] = [n[index], n[index+1]]; onChange(n); }} style={ghostButtonStyle} disabled={index === value.length - 1}>↓ Down</button>
          <button type="button" onClick={() => onChange(value.filter((_, i) => i !== index))} style={dangerButtonStyle}>✕ Remove</button>
        </div>
      </button>

      {/* ── collapsible body ── */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '0 16px 16px' }}>
              <ContentField
                label={isPlainObject(item) ? `${label} ${index + 1}` : 'Value'}
                fieldKey={String(index)}
                value={item}
                templateValue={itemTemplate}
                path={[...path, index]}
                onChange={(next) => { const n = [...value]; n[index] = next; onChange(n); }}
                onUpload={onUpload}
                uploadingByPath={uploadingByPath}
                depth={depth + 1}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

/* ─── ContentField ────────────────────────────────────────────── */
function ContentField({ label, fieldKey, value, templateValue, path, onChange, onUpload, uploadingByPath, depth = 0 }) {
  const pathKey = path.join('.');

  if (typeof value === 'string') {
    const multiline  = shouldUseTextarea(fieldKey, value);
    const uploadable = isImageField(fieldKey);
    const inputId    = `${pathKey}-upload`;

    return (
      <FieldFrame label={label}>
        <div style={{ display: 'grid', gap: '12px' }}>
          <TextInput value={value} onChange={onChange} multiline={multiline} />

          {uploadable && (
            <div style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <label
                  htmlFor={inputId}
                  style={{ ...secondaryButtonStyle, display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: uploadingByPath[pathKey] ? 'wait' : 'pointer' }}
                >
                  <span>📁</span>
                  {uploadingByPath[pathKey] ? 'Uploading…' : 'Upload Image'}
                </label>
                <input id={inputId} type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) onUpload(pathKey, f, onChange); e.target.value = ''; }} style={{ display: 'none' }} />
                {value && <a href={value} target="_blank" rel="noreferrer" style={{ ...INTER, fontSize: '12px', color: T.accent, textDecoration: 'none' }}>↗ View asset</a>}
              </div>
              {value && <img src={value} alt={label} style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: T.radiusSm, border: `1px solid ${T.border}` }} />}
            </div>
          )}
        </div>
      </FieldFrame>
    );
  }

  if (typeof value === 'number') {
    return (
      <FieldFrame label={label}>
        <TextInput value={String(value)} onChange={(v) => onChange(Number(v) || 0)} type="number" />
      </FieldFrame>
    );
  }

  if (typeof value === 'boolean') {
    return (
      <FieldFrame label={label}>
        <ToggleSwitch value={value} onChange={onChange} label={label} />
      </FieldFrame>
    );
  }

  if (Array.isArray(value)) {
    const itemTemplate = (Array.isArray(templateValue) && templateValue.length > 0) ? templateValue[0] : value[0];

    return (
      <Card style={{ padding: '20px', display: 'grid', gap: '16px', background: depth === 0 ? T.surface : 'rgba(255,255,255,0.02)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <Label>{label}</Label>
            <p style={{ ...INTER, margin: '4px 0 0', fontSize: '12px', color: T.muted }}>{value.length} item{value.length !== 1 ? 's' : ''}</p>
          </div>
          <button type="button" onClick={() => onChange([...value, createEmptyValue(itemTemplate ?? '')])} style={secondaryButtonStyle}>
            + Add Item
          </button>
        </div>

        {value.length === 0 && (
          <p style={{ ...INTER, margin: 0, fontSize: '14px', color: T.muted, padding: '12px 0' }}>No items yet — click <strong style={{ color: T.subtle }}>Add Item</strong> to start.</p>
        )}

        <div style={{ display: 'grid', gap: '12px' }}>
          {value.map((item, index) => (
            <CollapsibleArrayItem
              key={`${pathKey}-${index}`}
              label={label}
              index={index}
              item={item}
              itemTemplate={itemTemplate}
              path={path}
              value={value}
              onChange={onChange}
              onUpload={onUpload}
              uploadingByPath={uploadingByPath}
              depth={depth}
            />
          ))}
        </div>
      </Card>
    );
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value);

    if (depth === 0) {
      return (
        <div style={{ display: 'grid', gap: '20px' }}>
          {entries.map(([key, child]) => (
            <ContentField key={key} label={humanizeKey(key)} fieldKey={key} value={child} templateValue={templateValue?.[key]} path={[...path, key]} onChange={(next) => onChange({ ...value, [key]: next })} onUpload={onUpload} uploadingByPath={uploadingByPath} depth={depth + 1} />
          ))}
        </div>
      );
    }

    return (
      <Card style={{ padding: '18px', display: 'grid', gap: '16px' }}>
        <Label>{label}</Label>
        <div style={{ display: 'grid', gap: '16px' }}>
          {entries.map(([key, child]) => (
            <ContentField key={key} label={humanizeKey(key)} fieldKey={key} value={child} templateValue={templateValue?.[key]} path={[...path, key]} onChange={(next) => onChange({ ...value, [key]: next })} onUpload={onUpload} uploadingByPath={uploadingByPath} depth={depth + 1} />
          ))}
        </div>
      </Card>
    );
  }

  return null;
}

/* ─── Toast ───────────────────────────────────────────────────── */
function Toast({ message, type = 'success', onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4000);
    return () => clearTimeout(t);
  }, [message, onDismiss]);

  const isError = type === 'error';
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 24 }}
      style={{ position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)', zIndex: 9999, minWidth: '320px', maxWidth: '520px', padding: '14px 20px', borderRadius: '16px', border: `1px solid ${isError ? 'rgba(255,138,128,0.3)' : 'rgba(0,230,118,0.25)'}`, backgroundColor: isError ? 'rgba(30,10,10,0.92)' : 'rgba(5,25,15,0.92)', backdropFilter: 'blur(12px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
    >
      <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.6, color: isError ? '#ffb3ad' : '#c8ffd9' }}>{message}</p>
      <button onClick={onDismiss} style={{ background: 'none', border: 'none', color: T.muted, cursor: 'pointer', fontSize: '18px', lineHeight: 1, padding: '0 4px' }}>×</button>
    </motion.div>
  );
}

/* ─── Main Admin Component ────────────────────────────────────── */
export default function Admin() {
  const { content, configured, loading, error, refreshContent } = useCmsSite();
  const [drafts, setDrafts] = useState(() => createDefaultSiteContent());
  const [activeView, setActiveView] = useState(CMS_SECTION_KEYS[0]);
  const [toast, setToast] = useState(null); // { message, type }
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(configured);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminExists, setAdminExists] = useState(false);
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [savingTarget, setSavingTarget] = useState('');
  const [claimingAccess, setClaimingAccess] = useState(false);
  const [uploadingByPath, setUploadingByPath] = useState({});
  const [leadSubmissions, setLeadSubmissions] = useState([]);
  const [leadEdits, setLeadEdits] = useState({});
  const [leadsLoading, setLeadsLoading] = useState(false);
  const [savingLeadId, setSavingLeadId] = useState('');
  const [leadFilter, setLeadFilter] = useState('all');
  const [copiedEmail, setCopiedEmail] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [feedbacks, setFeedbacks] = useState([]);
  const [feedbacksLoading, setFeedbacksLoading] = useState(false);
  const [togglingFeedbackId, setTogglingFeedbackId] = useState('');
  const [deletingFeedbackId, setDeletingFeedbackId] = useState('');

  const showToast = useCallback((message, type = 'success') => setToast({ message, type }), []);

  const sectionLabels = useMemo(() => Object.fromEntries(CMS_SECTION_KEYS.map((k) => [k, humanizeKey(k)])), []);

  // Track which sections have unsaved changes
  const dirtyKeys = useMemo(() => CMS_SECTION_KEYS.filter((k) => !deepEqual(drafts[k], content[k])), [drafts, content]);

  useEffect(() => { setDrafts(cloneContent(content)); }, [content]);

  const loadLeads = useCallback(async () => {
    setLeadsLoading(true);
    try {
      const leads = await fetchLeadSubmissions();
      setLeadSubmissions(leads);
      setLeadEdits(Object.fromEntries(leads.map((l) => [l.id, { status: l.status ?? 'new', notes: l.notes ?? '' }])));
    } catch (e) { setAuthError(e.message || 'Unable to load leads.'); }
    finally { setLeadsLoading(false); }
  }, []);

  const loadFeedbacks = useCallback(async () => {
    setFeedbacksLoading(true);
    try { setFeedbacks(await fetchClientFeedbacks()); }
    catch (e) { showToast(e.message || 'Unable to load feedbacks.', 'error'); }
    finally { setFeedbacksLoading(false); }
  }, [showToast]);

  const syncAdminState = useCallback(async (nextUser = null) => {
    if (!configured) { setAuthLoading(false); setUser(null); setIsAdmin(false); setAdminExists(false); return; }
    setAuthLoading(true);
    try {
      const resolved   = nextUser ?? await getAuthenticatedUser();
      const adminEx    = await hasAdminUsers();
      const adminCheck = resolved && adminEx ? await currentUserIsAdmin() : false;
      setUser(resolved); setAdminExists(adminEx); setIsAdmin(adminCheck); setAuthError('');
      if (adminCheck) { await ensureCmsSections(); await refreshContent(); await loadLeads(); await loadFeedbacks(); }
      else { setLeadSubmissions([]); setLeadEdits({}); setFeedbacks([]); }
    } catch (e) { setAuthError(e.message || 'Unable to connect to CMS.'); }
    finally { setAuthLoading(false); }
  }, [configured, loadLeads, loadFeedbacks, refreshContent]);

  useEffect(() => {
    if (!configured) { setAuthLoading(false); return undefined; }
    void syncAdminState();
    const sub = subscribeToAuthChanges((_ev, session) => void syncAdminState(session?.user ?? null));
    return () => sub?.unsubscribe();
  }, [configured, syncAdminState]);

  const handleUpload = async (pathKey, file, applyValue) => {
    setUploadingByPath((c) => ({ ...c, [pathKey]: true }));
    try {
      const asset = await uploadCmsAsset(file, 'content');
      applyValue(asset.url);
      showToast('Asset uploaded. Save the section to publish.');
    } catch (e) { showToast(e.message || 'Upload failed.', 'error'); }
    finally { setUploadingByPath((c) => ({ ...c, [pathKey]: false })); }
  };

  const handleLogin = async (e) => {
    e.preventDefault(); setAuthError(''); setAuthLoading(true);
    try { await signInAdmin(email.trim(), password); setPassword(''); }
    catch (err) { setAuthLoading(false); setAuthError(err.message || 'Unable to sign in.'); }
  };

  const handleLogout = async () => {
    try { await signOutAdmin(); setLeadSubmissions([]); setLeadEdits({}); showToast('Signed out.'); }
    catch (err) { showToast(err.message || 'Sign-out failed.', 'error'); }
  };

  const handleClaimAccess = async () => {
    if (!user) return;
    setClaimingAccess(true); setAuthError('');
    try { await claimAdminAccess(user); await syncAdminState(user); showToast('Admin access claimed!'); }
    catch (e) { setAuthError(e.message || 'Unable to claim access.'); }
    finally { setClaimingAccess(false); }
  };

  const handleSaveSection = async (sectionKey) => {
    setSavingTarget(sectionKey); setAuthError('');
    try { await saveCmsSection(sectionKey, drafts[sectionKey]); await refreshContent(); showToast(`${sectionLabels[sectionKey]} saved ✓`); }
    catch (e) { showToast(e.message || 'Save failed.', 'error'); }
    finally { setSavingTarget(''); }
  };

  const handleSaveAll = async () => {
    setSavingTarget('all'); setAuthError('');
    try {
      const results = await Promise.allSettled(
        CMS_SECTION_KEYS.map((k) => saveCmsSection(k, drafts[k]))
      );
      await refreshContent();
      const failed = results.filter((r) => r.status === 'rejected');
      if (failed.length) {
        showToast(`${failed.length} section(s) failed to save.`, 'error');
      } else {
        showToast('All sections saved ✓');
      }
    } catch (e) { showToast(e.message || 'Save failed.', 'error'); }
    finally { setSavingTarget(''); }
  };

  const handleResetSection = (sectionKey) => {
    if (!window.confirm(`Reset "${sectionLabels[sectionKey]}" to the current live content? Your local changes will be lost.`)) return;
    setDrafts((c) => ({ ...c, [sectionKey]: cloneContent(content[sectionKey]) }));
    showToast(`${sectionLabels[sectionKey]} reset to live content.`);
  };

  const handleSaveLead = async (leadId) => {
    const edit = leadEdits[leadId]; if (!edit) return;
    setSavingLeadId(leadId);
    try { await updateLeadSubmission(leadId, edit); await loadLeads(); showToast('Lead updated ✓'); }
    catch (e) { showToast(e.message || 'Update failed.', 'error'); }
    finally { setSavingLeadId(''); }
  };

  const handleCopyEmail = (emailAddr) => {
    navigator.clipboard.writeText(emailAddr)
      .then(() => { setCopiedEmail(emailAddr); setTimeout(() => setCopiedEmail(''), 2000); })
      .catch(() => showToast('Could not copy to clipboard.', 'error'));
  };

  const handleToggleFeedbackPublished = async (fb) => {
    setTogglingFeedbackId(fb.id);
    try {
      await updateClientFeedback(fb.id, { published: !fb.published });
      await Promise.all([loadFeedbacks(), refreshContent()]);
      showToast(fb.published ? 'Removed from site.' : 'Published to site ✓');
    } catch (e) { showToast(e.message || 'Update failed.', 'error'); }
    finally { setTogglingFeedbackId(''); }
  };

  const handleDeleteFeedback = async (id) => {
    if (!window.confirm('Delete this feedback permanently?')) return;
    setDeletingFeedbackId(id);
    try {
      await deleteClientFeedback(id);
      await loadFeedbacks();
      showToast('Feedback deleted.');
    } catch (e) { showToast(e.message || 'Delete failed.', 'error'); }
    finally { setDeletingFeedbackId(''); }
  };

  const activeSectionContent = (activeView !== LEADS_VIEW_KEY && activeView !== FEEDBACKS_VIEW_KEY) ? drafts[activeView] : null;

  const leadCounts = useMemo(() => {
    const counts = { all: leadSubmissions.length };
    LEAD_STATUSES.forEach((s) => { counts[s] = leadSubmissions.filter((l) => (l.status ?? 'new') === s).length; });
    return counts;
  }, [leadSubmissions]);

  const filteredLeads = useMemo(
    () => leadFilter === 'all' ? leadSubmissions : leadSubmissions.filter((l) => (l.status ?? 'new') === leadFilter),
    [leadFilter, leadSubmissions],
  );

  /* ─── Render ──────────────────────────────────────────────── */
  return (
    <div style={{ minHeight: '100vh', background: `radial-gradient(ellipse at top left, rgba(0,230,118,0.09) 0%, transparent 40%), ${T.bg}`, color: T.text }}>
      {/* ── Top Bar ── */}
      <header style={{ position: 'sticky', top: 0, zIndex: 100, borderBottom: `1px solid ${T.border}`, backdropFilter: 'blur(16px)', background: 'rgba(6,6,8,0.85)', padding: '0 28px' }}>
        <div style={{ maxWidth: '1600px', margin: '0 auto', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {isAdmin && (
              <button onClick={() => setSidebarOpen((v) => !v)} style={{ ...ghostButtonStyle, padding: '8px 10px', fontSize: '16px' }} title="Toggle sidebar">
                ☰
              </button>
            )}
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span style={{ ...SYNE, fontSize: '20px', fontWeight: 700, letterSpacing: '-0.02em' }}>ADLUME</span>
                <span style={{ ...INTER, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: T.muted }}>CMS</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {isAdmin && dirtyKeys.length > 0 && (
              <span style={{ ...INTER, fontSize: '12px', color: '#fde68a', background: 'rgba(234,179,8,0.12)', border: '1px solid rgba(234,179,8,0.2)', padding: '4px 12px', borderRadius: '999px' }}>
                {dirtyKeys.length} unsaved
              </span>
            )}
            <Link to="/" style={{ ...ghostButtonStyle, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              ↗ View Site
            </Link>
            {isAdmin && (
              <button type="button" onClick={handleSaveAll} style={primaryButtonStyle} disabled={savingTarget === 'all'}>
                {savingTarget === 'all' ? 'Saving…' : '💾 Save All'}
              </button>
            )}
            {user && (
              <button type="button" onClick={handleLogout} style={ghostButtonStyle}>Sign Out</button>
            )}
          </div>
        </div>
      </header>

      <div style={{ maxWidth: '1600px', margin: '0 auto', padding: '24px 28px', display: 'grid', gap: '24px' }}>
        {/* ── Auth error banner ── */}
        {authError && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '14px 18px', borderRadius: T.radiusSm, border: '1px solid rgba(255,138,128,0.25)', background: 'rgba(255,138,128,0.07)' }}>
            <p style={{ ...INTER, margin: 0, fontSize: '14px', color: '#ffb3ad' }}>{authError}</p>
          </motion.div>
        )}

        {/* ── Not configured ── */}
        {!configured && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Card style={{ padding: '36px', maxWidth: '680px', display: 'grid', gap: '16px' }}>
              <span style={{ fontSize: '40px' }}>🔧</span>
              <Label>Setup Required</Label>
              <h2 style={{ ...SYNE, margin: 0, fontSize: '32px' }}>Supabase not configured</h2>
              <p style={{ ...INTER, margin: 0, fontSize: '15px', lineHeight: 1.8, color: T.subtle }}>
                To activate the CMS, add <code style={{ background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: '6px' }}>VITE_SUPABASE_URL</code> and{' '}
                <code style={{ background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: '6px' }}>VITE_SUPABASE_PUBLISHABLE_KEY</code> to your{' '}
                <code style={{ background: 'rgba(255,255,255,0.07)', padding: '2px 6px', borderRadius: '6px' }}>.env.local</code>, run the SQL schema, then return here.
              </p>
              <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>See <strong>CMS_SETUP.md</strong> for the full guide.</p>
            </Card>
          </motion.div>
        )}

        {/* ── Login ── */}
        {configured && !user && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 120px)' }}>
            <Card style={{ padding: '40px', width: '100%', maxWidth: '440px' }}>
              <form onSubmit={handleLogin} style={{ display: 'grid', gap: '20px' }}>
                <div style={{ textAlign: 'center', display: 'grid', gap: '10px' }}>
                  <span style={{ fontSize: '40px' }}>🔐</span>
                  <h2 style={{ ...SYNE, margin: 0, fontSize: '28px' }}>Sign in to CMS</h2>
                  <p style={{ ...INTER, margin: 0, fontSize: '14px', color: T.subtle }}>Enter your admin credentials to continue.</p>
                </div>
                <Divider />
                <FieldFrame label="Email">
                  <TextInput value={email} onChange={setEmail} type="email" placeholder="admin@example.com" />
                </FieldFrame>
                <FieldFrame label="Password">
                  <TextInput value={password} onChange={setPassword} type="password" placeholder="••••••••" />
                </FieldFrame>
                <button type="submit" disabled={authLoading} style={{ ...primaryButtonStyle, padding: '14px', justifyContent: 'center', textAlign: 'center' }}>
                  {authLoading ? 'Signing in…' : 'Sign In →'}
                </button>
                <p style={{ ...INTER, margin: 0, fontSize: '12px', lineHeight: 1.7, color: T.muted, textAlign: 'center' }}>
                  First time? Create a user in the Supabase dashboard.
                </p>
              </form>
            </Card>
          </motion.div>
        )}

        {/* ── Not admin ── */}
        {configured && user && !isAdmin && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Card style={{ padding: '36px', maxWidth: '600px', display: 'grid', gap: '16px' }}>
              <span style={{ fontSize: '40px' }}>{adminExists ? '🚫' : '👋'}</span>
              <h2 style={{ ...SYNE, margin: 0, fontSize: '28px' }}>
                {adminExists ? 'Access denied' : 'Claim admin access'}
              </h2>
              <p style={{ ...INTER, margin: 0, fontSize: '15px', lineHeight: 1.8, color: T.subtle }}>
                Signed in as <strong style={{ color: T.text }}>{user.email}</strong>.{' '}
                {adminExists
                  ? 'Only the registered admin account can access this panel.'
                  : 'No admin exists yet. Since this is a single-admin CMS, you can claim ownership now.'}
              </p>
              {!adminExists && (
                <button type="button" onClick={handleClaimAccess} disabled={claimingAccess} style={primaryButtonStyle}>
                  {claimingAccess ? 'Claiming…' : '✅ Claim Admin Access'}
                </button>
              )}
            </Card>
          </motion.div>
        )}

        {/* ── Admin workspace ── */}
        {configured && user && isAdmin && (
          <div style={{ display: 'grid', gridTemplateColumns: sidebarOpen ? 'clamp(220px, 22%, 280px) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '20px', alignItems: 'start' }}>
            {/* Sidebar */}
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} style={{ position: 'sticky', top: '80px' }}>
                <Card style={{ padding: '18px', display: 'grid', gap: '14px' }}>
                  <div style={{ display: 'grid', gap: '4px' }}>
                    <Label>Workspace</Label>
                    <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.subtle, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={user.email}>{user.email}</p>
                  </div>

                  <Divider />

                  <div style={{ display: 'grid', gap: '4px' }}>
                    <Label style={{ marginBottom: '6px' }}>Content Sections</Label>
                    {CMS_SECTION_KEYS.map((key) => {
                      const active = activeView === key;
                      const dirty  = dirtyKeys.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setActiveView(key)}
                          style={{ ...INTER, textAlign: 'left', padding: '10px 12px', borderRadius: T.radiusSm, border: `1px solid ${active ? 'rgba(0,230,118,0.3)' : 'transparent'}`, backgroundColor: active ? T.accentBg : 'transparent', color: active ? T.accent : T.text, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', transition: 'all 0.15s' }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>{SECTION_ICONS[key] ?? '📄'}</span>
                            {sectionLabels[key]}
                          </span>
                          {dirty && <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#fde68a', flexShrink: 0 }} title="Unsaved changes" />}
                        </button>
                      );
                    })}
                  </div>

                  <Divider />

                  <button
                     type="button"
                     onClick={() => setActiveView(LEADS_VIEW_KEY)}
                     style={{ ...INTER, textAlign: 'left', padding: '10px 12px', borderRadius: T.radiusSm, border: `1px solid ${activeView === LEADS_VIEW_KEY ? 'rgba(0,230,118,0.3)' : 'transparent'}`, backgroundColor: activeView === LEADS_VIEW_KEY ? T.accentBg : 'transparent', color: activeView === LEADS_VIEW_KEY ? T.accent : T.text, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', transition: 'all 0.15s' }}
                   >
                     <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                       <span>📥</span>
                       Lead Submissions
                     </span>
                     {leadCounts.new > 0 && (
                       <span style={{ ...INTER, fontSize: '11px', fontWeight: 700, background: STATUS_COLORS.new.bg, border: `1px solid ${STATUS_COLORS.new.border}`, color: STATUS_COLORS.new.text, padding: '2px 8px', borderRadius: '999px' }}>{leadCounts.new}</span>
                     )}
                   </button>

                  <button
                    type="button"
                    onClick={() => { setActiveView(FEEDBACKS_VIEW_KEY); void loadFeedbacks(); }}
                    style={{ ...INTER, textAlign: 'left', padding: '10px 12px', borderRadius: T.radiusSm, border: `1px solid ${activeView === FEEDBACKS_VIEW_KEY ? 'rgba(0,230,118,0.3)' : 'transparent'}`, backgroundColor: activeView === FEEDBACKS_VIEW_KEY ? T.accentBg : 'transparent', color: activeView === FEEDBACKS_VIEW_KEY ? T.accent : T.text, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', transition: 'all 0.15s' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span>⭐</span>
                      Client Feedbacks
                    </span>
                    {feedbacks.filter((f) => !f.published).length > 0 && (
                      <span style={{ ...INTER, fontSize: '11px', fontWeight: 700, background: 'rgba(234,179,8,0.18)', border: '1px solid rgba(234,179,8,0.32)', color: '#fde047', padding: '2px 8px', borderRadius: '999px' }}>
                        {feedbacks.filter((f) => !f.published).length}
                      </span>
                    )}
                  </button>
                </Card>
              </motion.div>
            )}

            {/* Main content */}
            <div style={{ display: 'grid', gap: '20px', minWidth: 0 }}>
              {/* Content section editor */}
              {activeView !== LEADS_VIEW_KEY && activeView !== FEEDBACKS_VIEW_KEY && activeSectionContent && (
                <motion.div key={activeView} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  <Card style={{ padding: '28px', display: 'grid', gap: '24px' }}>
                    {/* Section header */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <Label>Editing Section</Label>
                        <h2 style={{ ...SYNE, margin: 0, fontSize: 'clamp(24px, 3vw, 34px)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span>{SECTION_ICONS[activeView] ?? '📄'}</span>
                          {sectionLabels[activeView]}
                        </h2>
                        <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>
                          {dirtyKeys.includes(activeView)
                            ? '⚠️ You have unsaved changes in this section.'
                            : '✓ In sync with live content.'}
                        </p>
                      </div>

                      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignSelf: 'flex-start' }}>
                        <button type="button" onClick={() => handleResetSection(activeView)} style={ghostButtonStyle}>↩ Reset</button>
                        <button type="button" onClick={() => handleSaveSection(activeView)} style={primaryButtonStyle} disabled={savingTarget === activeView}>
                          {savingTarget === activeView ? 'Saving…' : '💾 Save Section'}
                        </button>
                      </div>
                    </div>

                    {loading && <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>Refreshing live content…</p>}

                    <Divider />

                    <ContentField
                      label={sectionLabels[activeView]}
                      fieldKey={activeView}
                      value={activeSectionContent}
                      templateValue={DEFAULT_TEMPLATE[activeView]}
                      path={[activeView]}
                      onChange={(next) => setDrafts((c) => ({ ...c, [activeView]: next }))}
                      onUpload={handleUpload}
                      uploadingByPath={uploadingByPath}
                    />

                    {/* Sticky save row at bottom */}
                    {dirtyKeys.includes(activeView) && (
                      <div style={{ position: 'sticky', bottom: '16px', display: 'flex', justifyContent: 'flex-end', gap: '10px', padding: '14px 18px', borderRadius: T.radius, background: 'rgba(6,6,8,0.9)', border: `1px solid ${T.border}`, backdropFilter: 'blur(12px)' }}>
                        <span style={{ ...INTER, fontSize: '13px', color: '#fde68a', alignSelf: 'center' }}>Unsaved changes</span>
                        <button type="button" onClick={() => handleResetSection(activeView)} style={ghostButtonStyle}>↩ Reset</button>
                        <button type="button" onClick={() => handleSaveSection(activeView)} style={primaryButtonStyle} disabled={savingTarget === activeView}>
                          {savingTarget === activeView ? 'Saving…' : '💾 Save Section'}
                        </button>
                      </div>
                    )}
                  </Card>
                </motion.div>
              )}

              {/* Feedbacks view */}
              {activeView === FEEDBACKS_VIEW_KEY && (
                <motion.div key="feedbacks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  <Card style={{ padding: '28px', display: 'grid', gap: '22px' }}>
                    {/* Header */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <Label>Testimonials Pipeline</Label>
                        <h2 style={{ ...SYNE, margin: 0, fontSize: 'clamp(24px, 3vw, 34px)' }}>⭐ Client Feedbacks</h2>
                        <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>
                          Toggle <strong style={{ color: T.subtle }}>Published</strong> to show/hide a testimonial on the main site.
                          Share <code style={{ background: 'rgba(255,255,255,0.06)', padding: '1px 6px', borderRadius: '6px', fontSize: '12px' }}>/feedback</code> with clients to collect new entries.
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <a
                          href="/feedback"
                          target="_blank"
                          rel="noreferrer"
                          style={{ ...ghostButtonStyle, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                        >
                          ↗ Feedback Form
                        </a>
                        <button type="button" onClick={() => void loadFeedbacks()} style={ghostButtonStyle}>
                          {feedbacksLoading ? '⟳ Refreshing…' : '↻ Refresh'}
                        </button>
                      </div>
                    </div>

                    <Divider />

                    {/* Empty state */}
                    {feedbacks.length === 0 && !feedbacksLoading && (
                      <div style={{ textAlign: 'center', padding: '48px 0', display: 'grid', gap: '10px' }}>
                        <span style={{ fontSize: '40px' }}>💬</span>
                        <p style={{ ...INTER, margin: 0, fontSize: '15px', color: T.subtle }}>No feedback submissions yet.</p>
                        <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>
                          Share <strong style={{ color: T.text }}>/feedback</strong> with your clients after project completion.
                        </p>
                      </div>
                    )}

                    {feedbacksLoading && (
                      <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>Loading feedbacks…</p>
                    )}

                    <div style={{ display: 'grid', gap: '16px' }}>
                      {feedbacks.map((fb) => (
                        <Card key={fb.id} style={{ padding: '22px', display: 'grid', gap: '16px', border: `1px solid ${fb.published ? 'rgba(0,230,118,0.2)' : T.border}` }}>
                          {/* Card header */}
                          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', alignItems: 'flex-start' }}>
                            <div style={{ display: 'grid', gap: '4px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                <h3 style={{ ...SYNE, margin: 0, fontSize: '18px' }}>{fb.client_name}</h3>
                                {fb.published && (
                                  <span style={{ ...INTER, fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 10px', borderRadius: '999px', background: 'rgba(0,230,118,0.12)', border: '1px solid rgba(0,230,118,0.25)', color: T.accent }}>
                                    Live on site
                                  </span>
                                )}
                              </div>
                              {(fb.client_role || fb.company) && (
                                <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.subtle }}>
                                  {[fb.client_role, fb.company].filter(Boolean).join(' · ')}
                                </p>
                              )}
                              {fb.project && (
                                <p style={{ ...INTER, margin: 0, fontSize: '12px', color: T.muted }}>Project: {fb.project}</p>
                              )}
                              <p style={{ ...INTER, margin: 0, fontSize: '12px', color: T.muted }}>{formatLeadDate(fb.created_at)}</p>
                            </div>

                            {/* Star rating display */}
                            <div style={{ display: 'flex', gap: '3px' }}>
                              {[1,2,3,4,5].map((s) => (
                                <span key={s} style={{ fontSize: '18px', color: s <= fb.rating ? '#FFD700' : 'rgba(255,255,255,0.12)' }}>★</span>
                              ))}
                            </div>
                          </div>

                          {/* Quote */}
                          <blockquote style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.8, color: '#d4d4d4', fontStyle: 'italic', borderLeft: `3px solid ${fb.published ? T.accent : T.border}`, paddingLeft: '16px' }}>
                            "{fb.quote}"
                          </blockquote>

                          {/* Actions */}
                          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                            <button
                              type="button"
                              onClick={() => handleToggleFeedbackPublished(fb)}
                              disabled={togglingFeedbackId === fb.id}
                              style={fb.published ? dangerButtonStyle : primaryButtonStyle}
                            >
                              {togglingFeedbackId === fb.id
                                ? 'Updating…'
                                : fb.published
                                  ? '✕ Remove from site'
                                  : '✓ Publish to site'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteFeedback(fb.id)}
                              disabled={deletingFeedbackId === fb.id}
                              style={dangerButtonStyle}
                            >
                              {deletingFeedbackId === fb.id ? 'Deleting…' : '🗑 Delete'}
                            </button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              )}

              {/* Leads view */}
              {activeView === LEADS_VIEW_KEY && (
                <motion.div key="leads" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                  <Card style={{ padding: '28px', display: 'grid', gap: '22px' }}>
                    {/* Leads header */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '14px', alignItems: 'flex-start' }}>
                      <div style={{ display: 'grid', gap: '6px' }}>
                        <Label>Pipeline</Label>
                        <h2 style={{ ...SYNE, margin: 0, fontSize: 'clamp(24px, 3vw, 34px)' }}>📥 Lead Submissions</h2>
                        <p style={{ ...INTER, margin: 0, fontSize: '13px', color: T.muted }}>Every form submission lands here. Update status and add notes.</p>
                      </div>
                      <button type="button" onClick={() => void loadLeads()} style={ghostButtonStyle}>
                        {leadsLoading ? '⟳ Refreshing…' : '↻ Refresh'}
                      </button>
                    </div>

                    {/* Stats row */}
                    {leadSubmissions.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {(['all', ...LEAD_STATUSES]).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setLeadFilter(s)}
                            style={{ ...INTER, padding: '7px 14px', borderRadius: '999px', fontSize: '12px', letterSpacing: '0.08em', cursor: 'pointer', transition: 'all 0.15s', border: leadFilter === s ? `1px solid ${s === 'all' ? T.accent : (STATUS_COLORS[s]?.border ?? T.border)}` : `1px solid ${T.border}`, background: leadFilter === s ? (s === 'all' ? T.accentBg : (STATUS_COLORS[s]?.bg ?? T.surface)) : T.surface, color: leadFilter === s ? (s === 'all' ? T.accent : (STATUS_COLORS[s]?.text ?? T.text)) : T.subtle }}
                          >
                            {s === 'all' ? 'All' : humanizeKey(s)}{' '}
                            <span style={{ opacity: 0.7 }}>({leadCounts[s] ?? 0})</span>
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Empty state */}
                    {filteredLeads.length === 0 && !leadsLoading && (
                      <div style={{ textAlign: 'center', padding: '48px 0', display: 'grid', gap: '10px' }}>
                        <span style={{ fontSize: '40px' }}>📭</span>
                        <p style={{ ...INTER, margin: 0, fontSize: '15px', color: T.subtle }}>
                          {leadFilter === 'all' ? 'No leads yet.' : `No ${humanizeKey(leadFilter)} leads.`}
                        </p>
                      </div>
                    )}

                    <div style={{ display: 'grid', gap: '16px' }}>
                      {filteredLeads.map((lead) => {
                        const edit = leadEdits[lead.id] ?? { status: lead.status ?? 'new', notes: lead.notes ?? '' };
                        return (
                          <Card key={lead.id} style={{ padding: '22px', display: 'grid', gap: '18px' }}>
                            {/* Lead card header */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '14px', alignItems: 'flex-start' }}>
                              <div style={{ display: 'grid', gap: '6px' }}>
                                <h3 style={{ ...SYNE, margin: 0, fontSize: '22px' }}>{lead.name}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                                  <span style={{ ...INTER, fontSize: '13px', color: T.subtle }}>{lead.company}</span>
                                  <span style={{ color: T.muted }}>·</span>
                                  <span style={{ ...INTER, fontSize: '13px', color: T.subtle }}>{lead.email}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyEmail(lead.email)}
                                    style={{ ...INTER, fontSize: '11px', padding: '2px 8px', borderRadius: '999px', border: `1px solid ${T.border}`, background: 'transparent', color: T.muted, cursor: 'pointer' }}
                                  >
                                    {copiedEmail === lead.email ? '✓ Copied' : 'Copy'}
                                  </button>
                                </div>
                                <p style={{ ...INTER, margin: 0, fontSize: '12px', color: T.muted }}>{formatLeadDate(lead.created_at)}</p>
                              </div>

                              <div style={{ display: 'grid', gap: '8px', alignItems: 'start' }}>
                                <Label muted>Status</Label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                  {LEAD_STATUSES.map((s) => {
                                    const c = STATUS_COLORS[s];
                                    const active = edit.status === s;
                                    return (
                                      <button
                                        key={s}
                                        type="button"
                                        onClick={() => setLeadEdits((cur) => ({ ...cur, [lead.id]: { ...edit, status: s } }))}
                                        style={{ ...INTER, fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 10px', borderRadius: '999px', cursor: 'pointer', border: active ? `1px solid ${c.border}` : `1px solid ${T.border}`, background: active ? c.bg : 'transparent', color: active ? c.text : T.muted, transition: 'all 0.15s' }}
                                      >
                                        {humanizeKey(s)}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>

                            {/* Detail grid */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '10px' }}>
                              {[
                                { label: 'Service',  value: lead.service },
                                { label: 'Budget',   value: lead.budget },
                                { label: 'Timeline', value: lead.timeline },
                                { label: 'Website',  value: lead.website || '—' },
                              ].map(({ label, value }) => (
                                <div key={label} style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${T.border}`, borderRadius: T.radiusSm, padding: '12px 14px' }}>
                                  <Label muted>{label}</Label>
                                  <p style={{ ...INTER, margin: '6px 0 0', fontSize: '13px', color: T.text, wordBreak: 'break-word' }}>{value}</p>
                                </div>
                              ))}
                            </div>

                            {/* Brief */}
                            <div style={{ background: 'rgba(255,255,255,0.025)', border: `1px solid ${T.border}`, borderRadius: T.radiusSm, padding: '16px' }}>
                              <Label muted style={{ marginBottom: '8px' }}>Project Brief</Label>
                              <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.8, color: '#d4d4d4', whiteSpace: 'pre-wrap' }}>{lead.brief}</p>
                            </div>

                            {/* Notes */}
                            <FieldFrame label="Internal Notes">
                              <textarea
                                rows={3}
                                value={edit.notes}
                                placeholder="Add private notes about this lead…"
                                onChange={(e) => setLeadEdits((cur) => ({ ...cur, [lead.id]: { ...edit, notes: e.target.value } }))}
                                style={{ width: '100%', minHeight: '90px', resize: 'vertical', borderRadius: '14px', border: `1px solid ${T.border}`, backgroundColor: 'rgba(255,255,255,0.03)', color: T.text, padding: '12px 16px', outline: 'none', ...INTER, fontSize: '14px', lineHeight: 1.7, boxSizing: 'border-box' }}
                              />
                            </FieldFrame>

                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                              <button type="button" onClick={() => handleSaveLead(lead.id)} style={primaryButtonStyle} disabled={savingLeadId === lead.id}>
                                {savingLeadId === lead.id ? 'Saving…' : '💾 Save Lead'}
                              </button>
                            </div>
                          </Card>
                        );
                      })}
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ── Toast notifications ── */}
      <AnimatePresence>
        {toast && (
          <Toast key={toast.message} message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
