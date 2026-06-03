/* ============================================================
   SeaScholar LMS — Tweaks panel (host bridge)
   Lets the demo be re-styled live: imagery, density, motion, greeting.
   ============================================================ */
import React, { useEffect } from 'react';
import { useTweaks, TweaksPanel, TweakSection, TweakToggle, TweakRadio, TweakText } from './tweaks-panel';

const TWEAK_DEFAULTS = {
  photos: true,
  density: "spacious",
  motion: true,
  greeting: "Ready to set sail today?",
};

function TweaksHost({ onChange }) {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // mirror the panel's values up into the App so context consumers re-render
  useEffect(() => { onChange({ ...t }); }, [t.photos, t.density, t.motion, t.greeting]);

  return (
    <TweaksPanel>
      <TweakSection label="Imagery" />
      <TweakToggle label="Show photos" value={t.photos} onChange={(v) => setTweak("photos", v)} />
      <TweakSection label="Layout" />
      <TweakRadio label="Density" value={t.density} options={["spacious", "compact"]} onChange={(v) => setTweak("density", v)} />
      <TweakToggle label="Motion" value={t.motion} onChange={(v) => setTweak("motion", v)} />
      <TweakSection label="Personalize" />
      <TweakText label="Dashboard greeting" value={t.greeting} onChange={(v) => setTweak("greeting", v)} />
    </TweaksPanel>
  );
}

export { TweaksHost, TWEAK_DEFAULTS };
