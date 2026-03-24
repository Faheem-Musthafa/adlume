import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCmsSite } from '../context/useCmsSite';
import { cloneContent, CMS_SECTION_KEYS, createDefaultSiteContent } from '../lib/cmsSections';
import {
  claimAdminAccess,
  currentUserIsAdmin,
  ensureCmsSections,
  fetchLeadSubmissions,
  getAuthenticatedUser,
  hasAdminUsers,
  saveCmsSection,
  signInAdmin,
  signOutAdmin,
  subscribeToAuthChanges,
  updateLeadSubmission,
  uploadCmsAsset,
} from '../lib/supabaseCms';

const SYNE = { fontFamily: "'Syne', sans-serif" };
const INTER = { fontFamily: "'Inter', sans-serif" };
const DEFAULT_TEMPLATE = createDefaultSiteContent();
const LEADS_VIEW_KEY = '__leads__';
const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'won', 'lost'];

function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function humanizeKey(value) {
  return value
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

function createEmptyValue(template) {
  if (Array.isArray(template)) {
    return [];
  }

  if (isPlainObject(template)) {
    return Object.fromEntries(
      Object.entries(template).map(([key, value]) => [key, createEmptyValue(value)]),
    );
  }

  if (typeof template === 'number') {
    return 0;
  }

  if (typeof template === 'boolean') {
    return false;
  }

  return '';
}

function shouldUseTextarea(fieldKey, value) {
  const key = String(fieldKey).toLowerCase();
  return (
    value.length > 90 ||
    [
      'description',
      'desc',
      'excerpt',
      'quote',
      'paragraph',
      'heading',
      'message',
      'helper',
      'title',
      'accent',
      'keywords',
      'brief',
      'text',
    ].some((token) => key.includes(token))
  );
}

function isImageField(fieldKey) {
  const key = String(fieldKey).toLowerCase();
  return ['img', 'image', 'background'].some((token) => key.includes(token));
}

function formatLeadDate(value) {
  if (!value) {
    return '';
  }

  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '28px',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function PanelLabel({ children, muted = false }) {
  return (
    <p
      style={{
        ...INTER,
        margin: 0,
        fontSize: '11px',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: muted ? '#6f6f6f' : '#8f8f8f',
      }}
    >
      {children}
    </p>
  );
}

function FieldFrame({ label, children, hint }) {
  return (
    <div style={{ display: 'grid', gap: '12px' }}>
      <div style={{ display: 'grid', gap: '6px' }}>
        <label style={{ ...INTER, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#bdbdbd' }}>
          {label}
        </label>
        {hint && (
          <p style={{ ...INTER, margin: 0, fontSize: '12px', lineHeight: 1.6, color: '#6f6f6f' }}>
            {hint}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}

function TextInput({ value, onChange, multiline = false, type = 'text' }) {
  const baseStyle = {
    width: '100%',
    borderRadius: '18px',
    border: '1px solid rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.03)',
    color: '#f8f8f8',
    padding: multiline ? '16px 18px' : '14px 18px',
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    lineHeight: 1.7,
  };

  if (multiline) {
    return (
      <textarea
        rows={5}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={{ ...baseStyle, resize: 'vertical', minHeight: '120px' }}
      />
    );
  }

  return (
    <input
      type={type}
      value={value}
      onChange={(event) => onChange(type === 'number' ? Number(event.target.value) : event.target.value)}
      style={baseStyle}
    />
  );
}

function ContentField({
  label,
  fieldKey,
  value,
  templateValue,
  path,
  onChange,
  onUpload,
  uploadingByPath,
  depth = 0,
}) {
  const pathKey = path.join('.');

  if (typeof value === 'string') {
    const multiline = shouldUseTextarea(fieldKey, value);
    const uploadable = isImageField(fieldKey);
    const inputId = `${pathKey}-upload`;

    return (
      <FieldFrame label={label}>
        <div style={{ display: 'grid', gap: '14px' }}>
          <TextInput value={value} onChange={onChange} multiline={multiline} />

          {uploadable && (
            <div style={{ display: 'grid', gap: '12px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                <label
                  htmlFor={inputId}
                  style={{
                    ...INTER,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '12px 16px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: '#f8f8f8',
                    cursor: uploadingByPath[pathKey] ? 'wait' : 'pointer',
                    fontSize: '12px',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                  }}
                >
                  {uploadingByPath[pathKey] ? 'Uploading...' : 'Upload Image'}
                </label>
                <input
                  id={inputId}
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (file) {
                      onUpload(pathKey, file, onChange);
                    }

                    event.target.value = '';
                  }}
                  style={{ display: 'none' }}
                />
                {value && (
                  <a
                    href={value}
                    target="_blank"
                    rel="noreferrer"
                    style={{ ...INTER, fontSize: '12px', color: '#00E676', textDecoration: 'none' }}
                  >
                    Open asset
                  </a>
                )}
              </div>

              {value && (
                <img
                  src={value}
                  alt={label}
                  style={{
                    width: '100%',
                    maxHeight: '220px',
                    objectFit: 'cover',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                />
              )}
            </div>
          )}
        </div>
      </FieldFrame>
    );
  }

  if (typeof value === 'number') {
    return (
      <FieldFrame label={label}>
        <TextInput value={String(value)} onChange={(nextValue) => onChange(Number(nextValue) || 0)} type="number" />
      </FieldFrame>
    );
  }

  if (typeof value === 'boolean') {
    return (
      <FieldFrame label={label}>
        <button
          type="button"
          onClick={() => onChange(!value)}
          style={{
            ...INTER,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            width: 'fit-content',
            padding: '12px 16px',
            borderRadius: '999px',
            border: '1px solid rgba(255,255,255,0.14)',
            backgroundColor: value ? 'rgba(0,230,118,0.14)' : 'rgba(255,255,255,0.03)',
            color: '#f8f8f8',
            cursor: 'pointer',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            fontSize: '12px',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: value ? '#00E676' : '#4c4c4c',
            }}
          />
          {value ? 'Enabled' : 'Disabled'}
        </button>
      </FieldFrame>
    );
  }

  if (Array.isArray(value)) {
    const itemTemplate = Array.isArray(templateValue) && templateValue.length > 0
      ? templateValue[0]
      : value[0];

    return (
      <Card
        style={{
          padding: '22px',
          display: 'grid',
          gap: '18px',
          background: depth === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.02)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: '6px' }}>
            <PanelLabel>{label}</PanelLabel>
            <p style={{ ...INTER, margin: 0, fontSize: '13px', color: '#6f6f6f' }}>
              {value.length} item{value.length === 1 ? '' : 's'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onChange([...value, createEmptyValue(itemTemplate ?? '')])}
            style={secondaryButtonStyle}
          >
            Add Item
          </button>
        </div>

        {value.length === 0 && (
          <p style={{ ...INTER, margin: 0, fontSize: '14px', color: '#6f6f6f' }}>
            No items yet. Add one to start editing this list.
          </p>
        )}

        {value.map((item, index) => (
          <Card key={`${pathKey}-${index}`} style={{ padding: '18px', display: 'grid', gap: '16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}>
              <PanelLabel>{label} {index + 1}</PanelLabel>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    if (index === 0) {
                      return;
                    }

                    const nextValue = [...value];
                    [nextValue[index - 1], nextValue[index]] = [nextValue[index], nextValue[index - 1]];
                    onChange(nextValue);
                  }}
                  style={ghostButtonStyle}
                >
                  Move Up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (index === value.length - 1) {
                      return;
                    }

                    const nextValue = [...value];
                    [nextValue[index + 1], nextValue[index]] = [nextValue[index], nextValue[index + 1]];
                    onChange(nextValue);
                  }}
                  style={ghostButtonStyle}
                >
                  Move Down
                </button>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((_, currentIndex) => currentIndex !== index))}
                  style={dangerButtonStyle}
                >
                  Remove
                </button>
              </div>
            </div>

            <ContentField
              label={isPlainObject(item) ? `${label} ${index + 1}` : 'Value'}
              fieldKey={String(index)}
              value={item}
              templateValue={itemTemplate}
              path={[...path, index]}
              onChange={(nextItem) => {
                const nextValue = [...value];
                nextValue[index] = nextItem;
                onChange(nextValue);
              }}
              onUpload={onUpload}
              uploadingByPath={uploadingByPath}
              depth={depth + 1}
            />
          </Card>
        ))}
      </Card>
    );
  }

  if (isPlainObject(value)) {
    const entries = Object.entries(value);

    if (depth === 0) {
      return (
        <div style={{ display: 'grid', gap: '20px' }}>
          {entries.map(([key, childValue]) => (
            <ContentField
              key={key}
              label={humanizeKey(key)}
              fieldKey={key}
              value={childValue}
              templateValue={templateValue?.[key]}
              path={[...path, key]}
              onChange={(nextChild) => onChange({ ...value, [key]: nextChild })}
              onUpload={onUpload}
              uploadingByPath={uploadingByPath}
              depth={depth + 1}
            />
          ))}
        </div>
      );
    }

    return (
      <Card style={{ padding: '22px', display: 'grid', gap: '18px' }}>
        <PanelLabel>{label}</PanelLabel>
        <div style={{ display: 'grid', gap: '18px' }}>
          {entries.map(([key, childValue]) => (
            <ContentField
              key={key}
              label={humanizeKey(key)}
              fieldKey={key}
              value={childValue}
              templateValue={templateValue?.[key]}
              path={[...path, key]}
              onChange={(nextChild) => onChange({ ...value, [key]: nextChild })}
              onUpload={onUpload}
              uploadingByPath={uploadingByPath}
              depth={depth + 1}
            />
          ))}
        </div>
      </Card>
    );
  }

  return null;
}

const secondaryButtonStyle = {
  ...INTER,
  padding: '12px 16px',
  borderRadius: '999px',
  border: '1px solid rgba(255,255,255,0.14)',
  backgroundColor: 'rgba(255,255,255,0.06)',
  color: '#f8f8f8',
  cursor: 'pointer',
  fontSize: '12px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
};

const ghostButtonStyle = {
  ...INTER,
  padding: '10px 14px',
  borderRadius: '999px',
  border: '1px solid rgba(255,255,255,0.12)',
  backgroundColor: 'transparent',
  color: '#d0d0d0',
  cursor: 'pointer',
  fontSize: '11px',
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
};

const dangerButtonStyle = {
  ...ghostButtonStyle,
  border: '1px solid rgba(255,120,120,0.22)',
  color: '#ff8a80',
};

export default function Admin() {
  const { content, configured, loading, error, refreshContent } = useCmsSite();
  const [drafts, setDrafts] = useState(() => createDefaultSiteContent());
  const [activeView, setActiveView] = useState(CMS_SECTION_KEYS[0]);
  const [statusMessage, setStatusMessage] = useState('');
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

  const sectionLabels = useMemo(
    () =>
      Object.fromEntries(CMS_SECTION_KEYS.map((key) => [key, humanizeKey(key)])),
    [],
  );

  useEffect(() => {
    setDrafts(cloneContent(content));
  }, [content]);

  const loadLeads = useCallback(async () => {
    setLeadsLoading(true);
    try {
      const leads = await fetchLeadSubmissions();
      setLeadSubmissions(leads);
      setLeadEdits(
        Object.fromEntries(
          leads.map((lead) => [
            lead.id,
            {
              status: lead.status ?? 'new',
              notes: lead.notes ?? '',
            },
          ]),
        ),
      );
    } catch (loadError) {
      setAuthError(loadError.message || 'Unable to load lead submissions.');
    } finally {
      setLeadsLoading(false);
    }
  }, []);

  const syncAdminState = useCallback(
    async (nextUser = null) => {
      if (!configured) {
        setAuthLoading(false);
        setUser(null);
        setIsAdmin(false);
        setAdminExists(false);
        return;
      }

      setAuthLoading(true);

      try {
        const resolvedUser = nextUser ?? await getAuthenticatedUser();
        const nextAdminExists = await hasAdminUsers();
        const nextIsAdmin =
          resolvedUser && nextAdminExists ? await currentUserIsAdmin() : false;

        setUser(resolvedUser);
        setAdminExists(nextAdminExists);
        setIsAdmin(nextIsAdmin);
        setAuthError('');

        if (nextIsAdmin) {
          await ensureCmsSections();
          await refreshContent();
          await loadLeads();
        } else {
          setLeadSubmissions([]);
          setLeadEdits({});
        }
      } catch (syncError) {
        setAuthError(syncError.message || 'Unable to connect to the CMS workspace.');
      } finally {
        setAuthLoading(false);
      }
    },
    [configured, loadLeads, refreshContent],
  );

  useEffect(() => {
    if (!configured) {
      setAuthLoading(false);
      return undefined;
    }

    void syncAdminState();
    const subscription = subscribeToAuthChanges((_event, session) => {
      void syncAdminState(session?.user ?? null);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, [configured, syncAdminState]);

  const handleUpload = async (pathKey, file, applyValue) => {
    setUploadingByPath((current) => ({ ...current, [pathKey]: true }));
    setStatusMessage('');
    setAuthError('');

    try {
      const asset = await uploadCmsAsset(file, 'content');
      applyValue(asset.url);
      setStatusMessage('Asset uploaded. Save the section to publish it.');
    } catch (uploadError) {
      setAuthError(uploadError.message || 'Unable to upload that asset.');
    } finally {
      setUploadingByPath((current) => ({ ...current, [pathKey]: false }));
    }
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setAuthError('');
    setStatusMessage('');
    setAuthLoading(true);

    try {
      await signInAdmin(email.trim(), password);
      setPassword('');
    } catch (loginError) {
      setAuthLoading(false);
      setAuthError(loginError.message || 'Unable to sign in.');
    }
  };

  const handleLogout = async () => {
    setAuthError('');
    setStatusMessage('');

    try {
      await signOutAdmin();
      setLeadSubmissions([]);
      setLeadEdits({});
      setStatusMessage('Signed out of the CMS workspace.');
    } catch (logoutError) {
      setAuthError(logoutError.message || 'Unable to sign out.');
    }
  };

  const handleClaimAccess = async () => {
    if (!user) {
      return;
    }

    setClaimingAccess(true);
    setAuthError('');

    try {
      await claimAdminAccess(user);
      await syncAdminState(user);
      setStatusMessage('Single-admin access claimed for this account.');
    } catch (claimError) {
      setAuthError(claimError.message || 'Unable to claim admin access.');
    } finally {
      setClaimingAccess(false);
    }
  };

  const handleSaveSection = async (sectionKey) => {
    setSavingTarget(sectionKey);
    setStatusMessage('');
    setAuthError('');

    try {
      await saveCmsSection(sectionKey, drafts[sectionKey]);
      await refreshContent();
      setStatusMessage(`${sectionLabels[sectionKey]} saved.`);
    } catch (saveError) {
      setAuthError(saveError.message || 'Unable to save that section.');
    } finally {
      setSavingTarget('');
    }
  };

  const handleSaveAll = async () => {
    setSavingTarget('all');
    setStatusMessage('');
    setAuthError('');

    try {
      for (const sectionKey of CMS_SECTION_KEYS) {
        await saveCmsSection(sectionKey, drafts[sectionKey]);
      }

      await refreshContent();
      setStatusMessage('All sections saved.');
    } catch (saveError) {
      setAuthError(saveError.message || 'Unable to save every section.');
    } finally {
      setSavingTarget('');
    }
  };

  const handleResetSection = (sectionKey) => {
    setDrafts((current) => ({
      ...current,
      [sectionKey]: cloneContent(content[sectionKey]),
    }));
    setStatusMessage(`${sectionLabels[sectionKey]} reset to the current live content.`);
  };

  const handleSaveLead = async (leadId) => {
    const leadEdit = leadEdits[leadId];

    if (!leadEdit) {
      return;
    }

    setSavingLeadId(leadId);
    setStatusMessage('');
    setAuthError('');

    try {
      await updateLeadSubmission(leadId, leadEdit);
      await loadLeads();
      setStatusMessage('Lead updated.');
    } catch (saveError) {
      setAuthError(saveError.message || 'Unable to update that lead.');
    } finally {
      setSavingLeadId('');
    }
  };

  const activeSectionContent =
    activeView !== LEADS_VIEW_KEY ? drafts[activeView] : null;

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(0,230,118,0.12) 0%, rgba(5,5,5,0) 28%), #050505',
        color: '#f8f8f8',
        padding: '32px',
      }}
    >
      <div style={{ maxWidth: '1500px', margin: '0 auto', display: 'grid', gap: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card style={{ padding: '28px', display: 'grid', gap: '20px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
              <div style={{ display: 'grid', gap: '10px' }}>
                <PanelLabel>Custom CMS</PanelLabel>
                <div>
                  <h1 style={{ ...SYNE, margin: 0, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 0.95 }}>
                    ADLUME control room.
                  </h1>
                  <p style={{ ...INTER, margin: '14px 0 0 0', fontSize: '15px', lineHeight: 1.8, color: '#9a9a9a', maxWidth: '50rem' }}>
                    Single-admin editing for site content, blog visibility, media assets, SEO settings, and incoming leads.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link
                  to="/"
                  style={{
                    ...secondaryButtonStyle,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  View Site
                </Link>
                {isAdmin && (
                  <button type="button" onClick={handleSaveAll} style={secondaryButtonStyle}>
                    {savingTarget === 'all' ? 'Saving All...' : 'Save All'}
                  </button>
                )}
                {user && (
                  <button type="button" onClick={handleLogout} style={ghostButtonStyle}>
                    Sign Out
                  </button>
                )}
              </div>
            </div>

            {(statusMessage || authError || error) && (
              <div
                style={{
                  padding: '16px 18px',
                  borderRadius: '18px',
                  border: `1px solid ${authError || error ? 'rgba(255,138,128,0.22)' : 'rgba(0,230,118,0.18)'}`,
                  backgroundColor: authError || error ? 'rgba(255,138,128,0.08)' : 'rgba(0,230,118,0.08)',
                }}
              >
                <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.7, color: authError || error ? '#ffb3ad' : '#c8ffd9' }}>
                  {authError || error?.message || statusMessage}
                </p>
              </div>
            )}
          </Card>
        </motion.div>

        {!configured && (
          <Card style={{ padding: '28px', display: 'grid', gap: '18px' }}>
            <PanelLabel>Setup Required</PanelLabel>
            <h2 style={{ ...SYNE, margin: 0, fontSize: '32px' }}>
              Supabase is not configured yet.
            </h2>
            <p style={{ ...INTER, margin: 0, fontSize: '15px', lineHeight: 1.8, color: '#9a9a9a', maxWidth: '48rem' }}>
              Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to your local env, run the SQL in `supabase/cms_schema.sql`, create an auth user in Supabase, then come back to `/admin`.
            </p>
          </Card>
        )}

        {configured && !user && (
          <Card style={{ padding: '28px', maxWidth: '560px' }}>
            <form onSubmit={handleLogin} style={{ display: 'grid', gap: '18px' }}>
              <PanelLabel>Admin Sign In</PanelLabel>
              <h2 style={{ ...SYNE, margin: 0, fontSize: '32px' }}>
                Enter the CMS workspace.
              </h2>
              <FieldFrame label="Email">
                <TextInput value={email} onChange={setEmail} type="email" />
              </FieldFrame>
              <FieldFrame label="Password">
                <TextInput value={password} onChange={setPassword} type="password" />
              </FieldFrame>
              <button type="submit" disabled={authLoading} style={secondaryButtonStyle}>
                {authLoading ? 'Signing In...' : 'Sign In'}
              </button>
              <p style={{ ...INTER, margin: 0, fontSize: '13px', lineHeight: 1.7, color: '#6f6f6f' }}>
                Create the first auth user inside the Supabase dashboard if you do not have one yet.
              </p>
            </form>
          </Card>
        )}

        {configured && user && !isAdmin && (
          <Card style={{ padding: '28px', display: 'grid', gap: '18px', maxWidth: '680px' }}>
            <PanelLabel>Access Check</PanelLabel>
            <h2 style={{ ...SYNE, margin: 0, fontSize: '32px' }}>
              {adminExists ? 'This account is not the CMS admin.' : 'No admin exists yet.'}
            </h2>
            <p style={{ ...INTER, margin: 0, fontSize: '15px', lineHeight: 1.8, color: '#9a9a9a' }}>
              Signed in as {user.email}. {adminExists
                ? 'Only the single approved admin account can edit content and manage leads.'
                : 'Because this project is single-admin only, the first authenticated account can claim ownership now.'}
            </p>

            {!adminExists && (
              <button type="button" onClick={handleClaimAccess} disabled={claimingAccess || authLoading} style={secondaryButtonStyle}>
                {claimingAccess ? 'Claiming Access...' : 'Claim Single Admin Access'}
              </button>
            )}
          </Card>
        )}

        {configured && user && isAdmin && (
          <div style={{ display: 'grid', gridTemplateColumns: '320px minmax(0, 1fr)', gap: '24px', alignItems: 'start' }}>
            <Card style={{ padding: '22px', position: 'sticky', top: '24px', display: 'grid', gap: '18px' }}>
              <div style={{ display: 'grid', gap: '8px' }}>
                <PanelLabel>Workspace</PanelLabel>
                <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.7, color: '#9a9a9a' }}>
                  Editing as {user.email}
                </p>
              </div>

              <div style={{ display: 'grid', gap: '10px' }}>
                {CMS_SECTION_KEYS.map((sectionKey) => (
                  <button
                    key={sectionKey}
                    type="button"
                    onClick={() => setActiveView(sectionKey)}
                    style={{
                      ...INTER,
                      textAlign: 'left',
                      padding: '14px 16px',
                      borderRadius: '18px',
                      border: '1px solid rgba(255,255,255,0.08)',
                      backgroundColor: activeView === sectionKey ? 'rgba(0,230,118,0.14)' : 'rgba(255,255,255,0.03)',
                      color: '#f8f8f8',
                      cursor: 'pointer',
                      fontSize: '13px',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {sectionLabels[sectionKey]}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setActiveView(LEADS_VIEW_KEY)}
                  style={{
                    ...INTER,
                    textAlign: 'left',
                    padding: '14px 16px',
                    borderRadius: '18px',
                    border: '1px solid rgba(255,255,255,0.08)',
                    backgroundColor: activeView === LEADS_VIEW_KEY ? 'rgba(0,230,118,0.14)' : 'rgba(255,255,255,0.03)',
                    color: '#f8f8f8',
                    cursor: 'pointer',
                    fontSize: '13px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  Lead Submissions
                </button>
              </div>
            </Card>

            <div style={{ display: 'grid', gap: '24px' }}>
              {activeView !== LEADS_VIEW_KEY && activeSectionContent && (
                <Card style={{ padding: '26px', display: 'grid', gap: '24px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      <PanelLabel>Editing Section</PanelLabel>
                      <h2 style={{ ...SYNE, margin: 0, fontSize: '34px' }}>
                        {sectionLabels[activeView]}
                      </h2>
                      <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.7, color: '#6f6f6f' }}>
                        Draft changes stay local until you save them.
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <button type="button" onClick={() => handleResetSection(activeView)} style={ghostButtonStyle}>
                        Reset Draft
                      </button>
                      <button type="button" onClick={() => handleSaveSection(activeView)} style={secondaryButtonStyle}>
                        {savingTarget === activeView ? 'Saving...' : 'Save Section'}
                      </button>
                    </div>
                  </div>

                  {loading && (
                    <p style={{ ...INTER, margin: 0, fontSize: '14px', color: '#6f6f6f' }}>
                      Refreshing live content...
                    </p>
                  )}

                  <ContentField
                    label={sectionLabels[activeView]}
                    fieldKey={activeView}
                    value={activeSectionContent}
                    templateValue={DEFAULT_TEMPLATE[activeView]}
                    path={[activeView]}
                    onChange={(nextSection) => {
                      setDrafts((current) => ({
                        ...current,
                        [activeView]: nextSection,
                      }));
                    }}
                    onUpload={handleUpload}
                    uploadingByPath={uploadingByPath}
                  />
                </Card>
              )}

              {activeView === LEADS_VIEW_KEY && (
                <Card style={{ padding: '26px', display: 'grid', gap: '22px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
                    <div style={{ display: 'grid', gap: '8px' }}>
                      <PanelLabel>Pipeline</PanelLabel>
                      <h2 style={{ ...SYNE, margin: 0, fontSize: '34px' }}>
                        Lead submissions
                      </h2>
                      <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.7, color: '#6f6f6f' }}>
                        Every successful form submission lands here.
                      </p>
                    </div>

                    <button type="button" onClick={() => void loadLeads()} style={ghostButtonStyle}>
                      {leadsLoading ? 'Refreshing...' : 'Refresh Leads'}
                    </button>
                  </div>

                  {leadSubmissions.length === 0 && !leadsLoading && (
                    <p style={{ ...INTER, margin: 0, fontSize: '14px', color: '#6f6f6f' }}>
                      No leads have been submitted yet.
                    </p>
                  )}

                  <div style={{ display: 'grid', gap: '18px' }}>
                    {leadSubmissions.map((lead) => {
                      const leadEdit = leadEdits[lead.id] ?? {
                        status: lead.status ?? 'new',
                        notes: lead.notes ?? '',
                      };

                      return (
                        <Card key={lead.id} style={{ padding: '22px', display: 'grid', gap: '18px' }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '16px' }}>
                            <div style={{ display: 'grid', gap: '8px' }}>
                              <h3 style={{ ...SYNE, margin: 0, fontSize: '28px' }}>
                                {lead.name}
                              </h3>
                              <p style={{ ...INTER, margin: 0, fontSize: '13px', color: '#9a9a9a' }}>
                                {lead.company} · {lead.email}
                              </p>
                              <p style={{ ...INTER, margin: 0, fontSize: '12px', color: '#6f6f6f' }}>
                                Received {formatLeadDate(lead.created_at)}
                              </p>
                            </div>

                            <div style={{ display: 'grid', gap: '6px', justifyItems: 'start' }}>
                              <PanelLabel muted>Status</PanelLabel>
                              <select
                                value={leadEdit.status}
                                onChange={(event) => {
                                  const nextStatus = event.target.value;
                                  setLeadEdits((current) => ({
                                    ...current,
                                    [lead.id]: {
                                      ...leadEdit,
                                      status: nextStatus,
                                    },
                                  }));
                                }}
                                style={{
                                  ...INTER,
                                  minWidth: '180px',
                                  borderRadius: '14px',
                                  border: '1px solid rgba(255,255,255,0.12)',
                                  backgroundColor: 'rgba(255,255,255,0.04)',
                                  color: '#f8f8f8',
                                  padding: '12px 14px',
                                }}
                              >
                                {LEAD_STATUSES.map((status) => (
                                  <option key={status} value={status}>
                                    {humanizeKey(status)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                            <Card style={{ padding: '16px' }}>
                              <PanelLabel muted>Service</PanelLabel>
                              <p style={{ ...INTER, margin: '8px 0 0 0', fontSize: '14px', color: '#f8f8f8' }}>
                                {lead.service}
                              </p>
                            </Card>
                            <Card style={{ padding: '16px' }}>
                              <PanelLabel muted>Budget</PanelLabel>
                              <p style={{ ...INTER, margin: '8px 0 0 0', fontSize: '14px', color: '#f8f8f8' }}>
                                {lead.budget}
                              </p>
                            </Card>
                            <Card style={{ padding: '16px' }}>
                              <PanelLabel muted>Timeline</PanelLabel>
                              <p style={{ ...INTER, margin: '8px 0 0 0', fontSize: '14px', color: '#f8f8f8' }}>
                                {lead.timeline}
                              </p>
                            </Card>
                            <Card style={{ padding: '16px' }}>
                              <PanelLabel muted>Website</PanelLabel>
                              <p style={{ ...INTER, margin: '8px 0 0 0', fontSize: '14px', color: '#f8f8f8', wordBreak: 'break-word' }}>
                                {lead.website || 'Not provided'}
                              </p>
                            </Card>
                          </div>

                          <Card style={{ padding: '18px', display: 'grid', gap: '10px' }}>
                            <PanelLabel muted>Lead Brief</PanelLabel>
                            <p style={{ ...INTER, margin: 0, fontSize: '14px', lineHeight: 1.8, color: '#d4d4d4', whiteSpace: 'pre-wrap' }}>
                              {lead.brief}
                            </p>
                          </Card>

                          <FieldFrame label="Internal Notes">
                            <textarea
                              rows={4}
                              value={leadEdit.notes}
                              onChange={(event) => {
                                const nextNotes = event.target.value;
                                setLeadEdits((current) => ({
                                  ...current,
                                  [lead.id]: {
                                    ...leadEdit,
                                    notes: nextNotes,
                                  },
                                }));
                              }}
                              style={{
                                width: '100%',
                                minHeight: '120px',
                                resize: 'vertical',
                                borderRadius: '18px',
                                border: '1px solid rgba(255,255,255,0.12)',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                color: '#f8f8f8',
                                padding: '16px 18px',
                                outline: 'none',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '14px',
                                lineHeight: 1.7,
                              }}
                            />
                          </FieldFrame>

                          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="button" onClick={() => handleSaveLead(lead.id)} style={secondaryButtonStyle}>
                              {savingLeadId === lead.id ? 'Saving...' : 'Save Lead'}
                            </button>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
