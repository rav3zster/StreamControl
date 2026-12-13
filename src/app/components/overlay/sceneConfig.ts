import type { CSSProperties } from "react";
import type { SceneConfig } from "../../store/broadcastStore";

// ============================================================================
// Helpers that translate a scene's SceneConfig into render inputs, WITHOUT
// changing any AXIOM visuals. Appearance overrides are applied as CSS custom
// properties on the scene root, so every child that already reads
// var(--nc-primary) / var(--nc-r-md) etc. re-skins live with zero refactoring.
// ============================================================================

const RADII: Record<Exclude<SceneConfig["appearance"]["radius"], "theme">, { sm: number; md: number; lg: number; xl: number }> = {
  sharp: { sm: 6, md: 8, lg: 12, xl: 16 },
  default: { sm: 12, md: 16, lg: 24, xl: 32 },
  round: { sm: 16, md: 22, lg: 30, xl: 40 },
};

export function appearanceVars(cfg: SceneConfig): CSSProperties {
  const { accent, radius } = cfg.appearance;
  const vars: Record<string, string> = {};

  if (accent) {
    vars["--nc-primary"] = accent;
    vars["--nc-line-brand"] = `color-mix(in srgb, ${accent} 40%, transparent)`;
  }

  if (radius !== "theme" && RADII[radius]) {
    const r = RADII[radius];
    vars["--nc-r-sm"] = `${r.sm}px`;
    vars["--nc-r-md"] = `${r.md}px`;
    vars["--nc-r-lg"] = `${r.lg}px`;
    vars["--nc-r-xl"] = `${r.xl}px`;
  }

  return vars as CSSProperties;
}

// Resolve a content value with a fallback default (empty = use default copy).
export function pick(cfg: SceneConfig, key: string, fallback: string): string {
  const v = cfg.content[key];
  return v && v.trim().length > 0 ? v : fallback;
}

export const on = (cfg: SceneConfig, key: string): boolean => cfg.widgets[key] !== false;
