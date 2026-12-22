import { useEffect, useState } from "react";
import { TIERS, type RsvpRecord, type TierId } from "@/data/event";

const KEY = "volta-rsvp-v1";

export type Draft = {
  name: string;
  email: string;
  org: string;
  note: string;
  tier: TierId;
};

const EMPTY: Draft = {
  name: "",
  email: "",
  org: "",
  note: "",
  tier: "standard",
};

function isTier(value: string): value is TierId {
  return TIERS.some((tier) => tier.id === value);
}

function parseRecord(raw: string): RsvpRecord | null {
  try {
    const data = JSON.parse(raw) as Partial<RsvpRecord>;
    if (!data || typeof data.name !== "string" || typeof data.email !== "string") return null;
    if (typeof data.tier !== "string" || !isTier(data.tier)) return null;
    if (typeof data.code !== "string" || typeof data.at !== "string") return null;
    return {
      name: data.name,
      email: data.email,
      org: typeof data.org === "string" ? data.org : "",
      note: typeof data.note === "string" ? data.note : "",
      tier: data.tier,
      code: data.code,
      at: data.at,
    };
  } catch {
    return null;
  }
}

function makeCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let out = "VT-";
  for (const byte of bytes) out += alphabet[byte % alphabet.length];
  return out;
}

export function useRsvp() {
  const [record, setRecord] = useState<RsvpRecord | null>(null);
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [ready, setReady] = useState(false);
  const [storageNote, setStorageNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = parseRecord(localStorage.getItem(KEY) ?? "");
      if (saved) {
        setRecord(saved);
        setDraft({
          name: saved.name,
          email: saved.email,
          org: saved.org,
          note: saved.note,
          tier: saved.tier,
        });
      }
    } catch {
      setStorageNote("读不到这台设备上的报名记录。");
    }
    setReady(true);
  }, []);

  function save(next: Draft) {
    const item: RsvpRecord = {
      name: next.name.trim(),
      email: next.email.trim(),
      org: next.org.trim(),
      note: next.note.trim(),
      tier: next.tier,
      code: makeCode(),
      at: new Date().toISOString(),
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(item));
      setStorageNote(null);
    } catch {
      setStorageNote("浏览器拦截了本地存储，刷新后这次报名会消失。");
    }
    setRecord(item);
    setDraft({
      name: item.name,
      email: item.email,
      org: item.org,
      note: item.note,
      tier: item.tier,
    });
  }

  function clear() {
    try {
      localStorage.removeItem(KEY);
    } catch {
      setStorageNote("浏览器拦截了本地存储。");
    }
    setRecord(null);
  }

  function setTier(tier: TierId) {
    setDraft((current) => ({ ...current, tier }));
  }

  return { record, draft, setDraft, setTier, ready, save, clear, storageNote };
}
