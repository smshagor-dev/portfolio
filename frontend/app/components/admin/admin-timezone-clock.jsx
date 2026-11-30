"use client";
import { useEffect, useMemo, useState } from "react";
import { FiClock } from "react-icons/fi";
const KEY = "portfolio_admin_timezone";
const COMMON = ["UTC", "Europe/London", "Europe/Berlin", "Europe/Riga", "Europe/Moscow", "Asia/Dhaka", "Asia/Kolkata", "Asia/Dubai", "Asia/Tokyo", "America/New_York", "America/Chicago", "America/Los_Angeles", "Australia/Sydney"];
function valid(zone) {
  try { if (!zone) return false; new Intl.DateTimeFormat("en-GB", {timeZone: zone}); return true; }
  catch { return false; }
}
export default function AdminTimezoneClock() {
  const [zone, setZone] = useState("UTC");
  const [now, setNow] = useState(null);
  const [zones, setZones] = useState(COMMON);
  useEffect(() => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch { /* optional */ }
    if (valid(saved)) setZone(saved);
    const supported = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("timeZone") : [];
    setZones([...new Set([...COMMON, ...supported, ...(valid(saved) ? [saved] : [])])]);
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const formatter = useMemo(() => new Intl.DateTimeFormat("en-GB", {timeZone:zone,hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}), [zone]);
  const dateFormatter = useMemo(() => new Intl.DateTimeFormat("en-GB", {timeZone:zone,day:"2-digit",month:"short",year:"numeric",timeZoneName:"shortOffset"}), [zone]);
  const date = now ? dateFormatter.formatToParts(now).map(p => p.type === "timeZoneName" && p.value === "GMT" ? "GMT+0" : p.value).join("") : "GMT+0";
  return (
    <div className="admin-clock">
      <FiClock aria-hidden="true" size={17} />
      <div className="admin-clock-display">
        <time dateTime={now?.toISOString()}>{now ? formatter.format(now) : "--:--:--"}</time>
        <span>{date}</span>
      </div>
      <select aria-label="Select time zone" value={zone} onChange={(event) => {
        const value = event.target.value;
        if (!valid(value)) return;
        setZone(value);
        try { localStorage.setItem(KEY, value); } catch { /* optional */ }
      }}>
        {zones.map(value => <option key={value} value={value}>{value === "UTC" ? "GMT+0 (UTC)" : value.replaceAll("_", " ")}</option>)}
      </select>
    </div>
  );
}
