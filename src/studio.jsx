/* ============================================================
   SeaScholar LMS — CREATIVE STUDIO
   Canvas-based co-branded image generator with real QR codes.
   ============================================================ */
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import QRCode from 'qrcode';
import { Icon, Button, Tag, Card, Avatar, PageHead, PhotoCover } from './ui';
import { ADMIN_AGENTS } from './data';

/* ---- 3 preloaded sample images ---- */
const SAMPLE_IMAGES = [
  { id: 's1', label: 'Mediterranean', url: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1280&q=80' },
  { id: 's2', label: 'Alaska Glacier', url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1280&q=80' },
  { id: 's3', label: 'Luxury Ocean', url: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1280&q=80' },
];

/* ---- Load an image as an HTMLImageElement, CORS-safe ---- */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load: ' + src));
    img.src = src;
  });
}

/* ---- Core canvas generator — returns a PNG data URL ---- */
async function generateCreativeCanvas(imageUrl, agent) {
  const W = 1080, H_BANNER = 200;
  const SCALE = 2; // render at 2x, display at 1x for crisp text

  /* -- load image first so we can derive its natural aspect ratio -- */
  let img = null;
  let H_IMG = 720; // fallback if image fails to load
  try {
    img = await loadImage(imageUrl);
    H_IMG = Math.round(W * img.height / img.width);
  } catch { /* use fallback height */ }

  const H = H_IMG + H_BANNER;
  const canvas = document.createElement('canvas');
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.scale(SCALE, SCALE);

  /* -- creative image — full image at natural ratio, no cropping -- */
  if (img) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, W, H_IMG);
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H_IMG);
    g.addColorStop(0, '#0B3D5C'); g.addColorStop(1, '#2EA6A6');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H_IMG);
  }

  /* -- navy banner -- */
  ctx.fillStyle = '#0B3D5C';
  ctx.fillRect(0, H_IMG, W, H_BANNER);

  /* -- teal accent stripe -- */
  ctx.fillStyle = '#2EA6A6';
  ctx.fillRect(0, H_IMG, W, 5);

  const TX = 44;          // text left margin
  const TW = W - 230;     // text max width (leave room for QR)
  const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  /* -- agent name -- */
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 34px ${FONT}`;
  ctx.textBaseline = 'top';
  ctx.fillText(agent.name, TX, H_IMG + 24, TW);

  /* -- designation -- */
  ctx.fillStyle = '#2EA6A6';
  ctx.font = `600 20px ${FONT}`;
  ctx.fillText(agent.designation, TX, H_IMG + 68, TW);

  /* -- contact info -- */
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = `400 17px ${FONT}`;
  ctx.fillText(agent.phone, TX, H_IMG + 110, TW);
  ctx.fillText(agent.email, TX, H_IMG + 140, TW);

  /* -- QR code (links to agent email as vCard contact) -- */
  try {
    const qrText = `BEGIN:VCARD\nVERSION:3.0\nFN:${agent.name}\nTEL:${agent.phone}\nEMAIL:${agent.email}\nEND:VCARD`;
    const qrDataUrl = await QRCode.toDataURL(qrText, {
      width: 168, margin: 1,
      color: { dark: '#0B3D5C', light: '#FFFFFF' },
    });
    const qrImg = await loadImage(qrDataUrl);
    ctx.drawImage(qrImg, W - 200, H_IMG + 16, 168, 168);
  } catch (e) {
    console.warn('QR failed for', agent.name, e);
  }

  return canvas.toDataURL('image/png');
}

/* ---- Build studio-agent objects from admin data ---- */
function toStudioAgent(a, idx) {
  return {
    name: a.name,
    initials: a.name.split(' ').map(n => n[0]).slice(0, 2).join(''),
    designation: ['Senior Cruise Specialist', 'Cruise Consultant', 'Travel Advisor', 'Cruise Specialist'][idx % 4],
    phone: '+91 ' + (98000 + (a.name.length * 137) % 1999) + ' ' + (10000 + (idx * 7919) % 89999),
    email: a.email,
  };
}

/* ---- Download helper ---- */
function downloadImage(dataUrl, agentName) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `seascholar-${agentName.replace(/\s+/g, '-').toLowerCase()}.png`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}

/* ---- Lightbox ---- */
function Lightbox({ items, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex);
  const item = items[idx];
  const hasPrev = idx > 0;
  const hasNext = idx < items.length - 1;

  const prev = useCallback(() => setIdx(i => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIdx(i => Math.min(items.length - 1, i + 1)), [items.length]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose, prev, next]);

  /* lock body scroll while open */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'rgba(0,0,0,0.90)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      {/* Top bar — always visible at top of viewport */}
      <div
        className="flex items-center justify-between w-full px-6 py-3 shrink-0"
        style={{ maxWidth: 900 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-white font-semibold text-[15px]">{item.agent.name}</span>
          {items.length > 1 && (
            <span className="text-white/40 text-[13px]">{idx + 1} / {items.length}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadImage(item.dataUrl, item.agent.name)}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-[13px] font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Icon name="Download" size={15} /> Download
          </button>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full grid place-items-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Icon name="X" size={20} />
          </button>
        </div>
      </div>

      {/* Image row — arrows + image side by side so nothing overflows */}
      <div
        className="flex items-center justify-center gap-3 w-full px-4 shrink-0"
        style={{ maxHeight: 'calc(100vh - 120px)' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 shrink-0 flex justify-center">
          {hasPrev && (
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full grid place-items-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Icon name="ChevronLeft" size={26} />
            </button>
          )}
        </div>

        <img
          src={item.dataUrl}
          alt={item.agent.name}
          style={{
            maxWidth: 'min(780px, calc(100vw - 120px))',
            maxHeight: 'calc(100vh - 130px)',
            width: 'auto',
            height: 'auto',
            objectFit: 'contain',
            borderRadius: '12px',
            boxShadow: '0 24px 72px rgba(0,0,0,0.7)',
            display: 'block',
          }}
        />

        <div className="w-10 shrink-0 flex justify-center">
          {hasNext && (
            <button
              onClick={next}
              className="w-10 h-10 rounded-full grid place-items-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Icon name="ChevronRight" size={26} />
            </button>
          )}
        </div>
      </div>

      {/* Dots + designation — bottom */}
      <div
        className="flex flex-col items-center gap-2 mt-3 shrink-0"
        onClick={e => e.stopPropagation()}
      >
        {items.length > 1 && (
          <div className="flex items-center gap-1.5">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className="transition-all rounded-full"
                style={{
                  width: i === idx ? 20 : 8,
                  height: 8,
                  background: i === idx ? '#2EA6A6' : 'rgba(255,255,255,0.25)',
                }}
              />
            ))}
          </div>
        )}
        <p className="text-white/40 text-[12px] font-medium">{item.agent.designation}</p>
      </div>
    </div>
  );
}

/* ---- Static preview card (shown before generation) ---- */
function PreviewCard({ imageUrl, agent }) {
  if (!agent) return null;
  return (
    <div className="rounded-2xl overflow-hidden shadow-lift bg-white">
      {/* Image at natural aspect ratio — no cropping, no forced dimensions */}
      <div className="relative bg-[#f0f2f4]">
        <img src={imageUrl} alt="" className="w-full h-auto block" crossOrigin="anonymous" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(to top, rgba(0,0,0,.18) 0%, transparent 40%)' }} />
      </div>
      <div className="flex items-center gap-3.5 px-4 py-3.5 border-t-[3px]" style={{ background: '#0B3D5C', borderColor: '#2EA6A6' }}>
        <Avatar initials={agent.initials} size={44} />
        <div className="min-w-0 flex-1">
          <div className="font-bold text-white text-[15.5px] leading-tight truncate">{agent.name}</div>
          <div className="font-semibold text-[12.5px] truncate" style={{ color: '#2EA6A6' }}>{agent.designation}</div>
          <div className="flex items-center gap-3 text-white/60 mt-0.5 text-[11.5px]">
            <span className="flex items-center gap-1"><Icon name="Phone" size={11} />{agent.phone}</span>
          </div>
        </div>
        <div className="shrink-0 w-14 h-14 bg-white rounded-lg grid place-items-center">
          <div className="grid grid-cols-5 gap-px opacity-40">
            {Array.from({ length: 25 }).map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-[1px]" style={{ background: (i + Math.floor(i / 5)) % 3 === 0 ? '#0B3D5C' : 'transparent' }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- Main component ---- */
function CreativeStudio() {
  const [imgSrc, setImgSrc]       = useState(SAMPLE_IMAGES[0].url);
  const [imgLabel, setImgLabel]   = useState(SAMPLE_IMAGES[0].label);
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const fileRef = useRef(null);

  const baseAgents = useMemo(() => ADMIN_AGENTS.map(toStudioAgent), []);
  const [extraAgents, setExtraAgents] = useState([]);
  const agents = [...baseAgents, ...extraAgents];
  const [selected, setSelected]   = useState(() => baseAgents.slice(0, 3).map(a => a.email));
  const [adding, setAdding]       = useState(false);
  const [newA, setNewA]           = useState({ name: '', email: '', phone: '' });

  const [generated, setGenerated] = useState([]); // { email, agent, dataUrl }[]
  const [working, setWorking]     = useState(false);
  const [lightbox, setLightbox]   = useState(null); // null | { idx: number }

  const toggle = (email) => { setSelected(s => s.includes(email) ? s.filter(e => e !== email) : [...s, email]); setGenerated([]); };
  const allSel = selected.length === agents.length;
  const toggleAll = () => { setSelected(allSel ? [] : agents.map(a => a.email)); setGenerated([]); };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (uploadedUrl) URL.revokeObjectURL(uploadedUrl);
    const url = URL.createObjectURL(file);
    setUploadedUrl(url);
    setImgSrc(url);
    setImgLabel(file.name);
    setGenerated([]);
  };

  const selectSample = (s) => { setImgSrc(s.url); setImgLabel(s.label); setGenerated([]); };

  const addAgent = () => {
    if (!newA.name.trim()) return;
    const a = {
      name: newA.name.trim(),
      email: newA.email.trim() || newA.name.trim().toLowerCase().replace(/\s+/g, '.') + '@azurevoyages.com',
      phone: newA.phone.trim() || '+91 98100 00000',
      designation: 'Cruise Consultant',
      initials: newA.name.trim().split(' ').map(n => n[0]).slice(0, 2).join(''),
    };
    setExtraAgents(x => [...x, a]);
    setSelected(s => [...s, a.email]);
    setNewA({ name: '', email: '', phone: '' });
    setAdding(false);
    setGenerated([]);
  };

  const generate = async () => {
    if (!selected.length || !imgSrc) return;
    setWorking(true);
    setGenerated([]);
    const targets = agents.filter(a => selected.includes(a.email));
    const results = [];
    for (const agent of targets) {
      try {
        const dataUrl = await generateCreativeCanvas(imgSrc, agent);
        results.push({ email: agent.email, agent, dataUrl });
      } catch (e) { console.error('Generate failed for', agent.name, e); }
    }
    setGenerated(results);
    setWorking(false);
  };

  const downloadAll = () => generated.forEach(({ agent, dataUrl }, i) => setTimeout(() => downloadImage(dataUrl, agent.name), i * 120));

  const inp = 'w-full h-10 px-3 rounded-lg border border-line bg-white text-[13.5px] text-ink placeholder:text-muted/70 focus:outline-none focus:border-teal focus:ring-4 focus:ring-teal/10 transition-all';

  return (
    <>
    {lightbox && (
      <Lightbox
        items={generated}
        startIndex={lightbox.idx}
        onClose={() => setLightbox(null)}
      />
    )}
    <div className="max-w-[1280px] mx-auto px-8 py-9 page-pad">
      <PageHead
        eyebrow={<React.Fragment><Icon name="Sparkles" size={15} className="text-[#b07d2c]" /> <span className="text-[#b07d2c]">Premium add-on · Admin only</span></React.Fragment>}
        title="Creative Studio"
        subtitle="Pick a creative, choose your agents, and generate co-branded images — each with the agent's name, contact details, and a personal QR code baked right in."
        className="mb-7 anim-rise"
      />

      <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] gap-7 anim-rise" style={{ animationDelay: '60ms' }}>

        {/* ── LEFT — controls ── */}
        <div className="space-y-5">

          {/* Step 1 — choose creative */}
          <Card className="p-5">
            <h3 className="font-bold text-ink text-[15px] mb-3 flex items-center gap-2">
              <Icon name="Image" size={17} className="text-teal" /> 1 · Choose a creative
            </h3>

            {/* Upload zone — shows image preview when something is selected */}
            {uploadedUrl ? (
              <div className="rounded-xl border-2 border-dashed border-teal/40 bg-mist/40 mb-3 overflow-hidden">
                <div className="relative bg-[#f0f2f4]">
                  <img src={imgSrc} alt={imgLabel} className="w-full h-auto block" crossOrigin="anonymous" />
                </div>
                <div className="flex items-center gap-2 px-3 py-2.5">
                  <Icon name="ImageCheck" size={15} className="text-teal shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12.5px] font-semibold text-ink truncate">{imgLabel}</div>
                  </div>
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="text-[11.5px] font-bold text-teal hover:underline shrink-0"
                  >Click to replace</button>
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileRef.current?.click()}
                className="rounded-xl border-2 border-dashed border-line bg-mist/50 px-4 py-5 flex flex-col items-center gap-2 mb-3 hover:border-teal/40 transition-colors cursor-pointer"
              >
                <div className="w-10 h-10 rounded-xl bg-teal/10 text-teal grid place-items-center">
                  <Icon name="Upload" size={19} />
                </div>
                <div className="text-center">
                  <div className="text-[13px] font-semibold text-ink">Upload a marketing creative</div>
                  <div className="text-[11.5px] text-muted mt-0.5">JPG, PNG, WebP · or pick a sample below</div>
                </div>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />

            {/* Sample thumbnails */}
            <div className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2 px-0.5">Sample images</div>
            <div className="grid grid-cols-3 gap-2.5">
              {SAMPLE_IMAGES.map(s => {
                const active = imgSrc === s.url;
                return (
                  <button key={s.id} onClick={() => selectSample(s)}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all group ${active ? 'border-teal shadow-soft -translate-y-0.5' : 'border-transparent hover:border-line'}`}
                  >
                    <img src={s.url} alt={s.label} className="h-16 w-full object-cover" crossOrigin="anonymous" />
                    <div className={`absolute inset-0 flex items-end justify-center pb-1.5 bg-gradient-to-t from-black/50 to-transparent transition-opacity ${active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className="text-white text-[10px] font-bold tracking-wide">{s.label}</span>
                    </div>
                    {active && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-teal grid place-items-center">
                        <Icon name="Check" size={13} className="text-white" stroke={3} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Step 2 — select agents */}
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-ink text-[15px] flex items-center gap-2">
                <Icon name="Users" size={17} className="text-teal" /> 2 · Select agents
              </h3>
              <button onClick={toggleAll} className="text-[12.5px] font-bold text-teal hover:underline">
                {allSel ? 'Clear all' : 'Select all'}
              </button>
            </div>

            <div className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1 -mr-1">
              {agents.map(a => {
                const on = selected.includes(a.email);
                return (
                  <button key={a.email} onClick={() => toggle(a.email)}
                    className={`w-full flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${on ? 'border-teal bg-teal/[0.06]' : 'border-line bg-white hover:border-navy/20'}`}
                  >
                    <div className={`w-5 h-5 rounded-md grid place-items-center shrink-0 transition-all ${on ? 'bg-teal text-white' : 'border-2 border-ink/15'}`}>
                      {on && <Icon name="Check" size={13} stroke={3} />}
                    </div>
                    <Avatar initials={a.initials} size={32} />
                    <div className="min-w-0 flex-1">
                      <div className="text-[13.5px] font-semibold text-ink truncate">{a.name}</div>
                      <div className="text-[11.5px] text-muted truncate">{a.designation}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {adding ? (
              <div className="mt-3 rounded-xl border border-teal/30 bg-teal/[0.04] p-3.5 space-y-2.5">
                <div className="text-[12.5px] font-bold text-ink flex items-center gap-1.5">
                  <Icon name="UserPlus" size={15} className="text-teal" /> New agent
                </div>
                <input className={inp} placeholder="Full name" value={newA.name} onChange={e => setNewA({ ...newA, name: e.target.value })} />
                <div className="grid grid-cols-2 gap-2.5">
                  <input className={inp} placeholder="Email" value={newA.email} onChange={e => setNewA({ ...newA, email: e.target.value })} />
                  <input className={inp} placeholder="Phone" value={newA.phone} onChange={e => setNewA({ ...newA, phone: e.target.value })} />
                </div>
                <div className="flex gap-2">
                  <Button variant="teal" size="sm" icon="Check" className="flex-1" onClick={addAgent}>Add agent</Button>
                  <Button variant="ghost" size="sm" onClick={() => setAdding(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <button onClick={() => setAdding(true)}
                className="mt-3 w-full flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line hover:border-teal/50 hover:bg-teal/[0.03] py-2.5 text-[13.5px] font-semibold text-muted hover:text-teal transition-all"
              >
                <Icon name="UserPlus" size={16} /> Add a new agent
              </button>
            )}

            <Button
              variant="primary" size="lg"
              icon={working ? 'Loader' : 'Sparkles'}
              className={`w-full mt-4 ${working ? '[&_svg]:animate-spin' : ''} ${!selected.length ? 'opacity-40 pointer-events-none' : ''}`}
              onClick={generate}
            >
              {working ? 'Generating…' : `Generate ${selected.length} creative${selected.length !== 1 ? 's' : ''}`}
            </Button>
          </Card>
        </div>

        {/* ── RIGHT — preview + results ── */}
        <div>
          {/* Live preview */}
          <Card className="p-7 bg-gradient-to-br from-mist to-white">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-muted">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" /> Live preview
              </div>
              <Tag tone="navy" icon="ShieldCheck">Brand-approved</Tag>
            </div>
            <div className="max-w-[440px] mx-auto">
              <PreviewCard imageUrl={imgSrc} agent={agents.find(a => a.email === selected[0]) || agents[0]} />
            </div>
            <p className="text-center text-[12.5px] text-muted mt-5">
              Exports at 2× resolution (2160×1840 px) · QR links to agent contact
            </p>
          </Card>

          {/* Generated results grid */}
          {generated.length > 0 && (
            <div className="mt-7 anim-rise">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-ink text-[16px] flex items-center gap-2">
                  <Icon name="CircleCheckBig" size={18} className="text-success" />
                  {generated.length} personalised creative{generated.length !== 1 ? 's' : ''} ready
                </h3>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" icon="MessageCircle" className="!text-[#1a8a4a]">Send via WhatsApp</Button>
                  <Button variant="ghost" size="sm" icon="Mail">Send via Email</Button>
                  <Button variant="outline" size="sm" icon="Download" onClick={downloadAll}>Export all</Button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {generated.map(({ email, agent, dataUrl }, cardIdx) => (
                  <div key={email} className="anim-rise" style={{ animationDelay: `${cardIdx * 60}ms` }}>
                    {/* Clickable image — opens lightbox */}
                    <div
                      className="rounded-2xl overflow-hidden shadow-lift border border-line relative group cursor-zoom-in"
                      onClick={() => setLightbox({ idx: cardIdx })}
                    >
                      <img src={dataUrl} alt={agent.name} className="w-full block" />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 bg-white/90 text-ink text-[12.5px] font-bold px-3.5 py-2 rounded-full shadow-md">
                          <Icon name="Maximize2" size={14} /> View full size
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2.5">
                      <button className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-[#25D366]/12 text-[#1a8a4a] text-[12.5px] font-bold hover:bg-[#25D366]/20 transition-colors">
                        <Icon name="MessageCircle" size={15} /> WhatsApp
                      </button>
                      <button className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-lg bg-navy/8 text-navy text-[12.5px] font-bold hover:bg-navy/12 transition-colors">
                        <Icon name="Mail" size={15} /> Email
                      </button>
                      <button
                        onClick={() => downloadImage(dataUrl, agent.name)}
                        title={`Download ${agent.name}'s creative`}
                        className="w-9 h-9 rounded-lg border border-line bg-white grid place-items-center text-muted hover:text-teal hover:border-teal/40 transition-colors shrink-0"
                      >
                        <Icon name="Download" size={15} />
                      </button>
                    </div>
                    <div className="text-center text-[11.5px] text-muted font-medium mt-1.5">{agent.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </>
  );
}

export { CreativeStudio };
