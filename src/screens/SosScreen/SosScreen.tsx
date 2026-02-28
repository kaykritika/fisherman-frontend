import { useMemo, useState } from "react";
import { CheckCircle2, Flag, ImagePlus, Send, Siren } from "lucide-react";
import styles from "./SosScreen.module.css";
import { useLiveLocation } from "../../hooks/useLiveLocation";

type SosState =
  | { mode: "idle" }
  | { mode: "sent"; sentAtIso: string };

function fmtCoord(v: number | null) {
  if (v == null || Number.isNaN(v)) return "—";
  return v.toFixed(6);
}

function fmtTime(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString();
}

export function SosScreen() {
  const loc = useLiveLocation();
  const [sos, setSos] = useState<SosState>({ mode: "idle" });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [desc, setDesc] = useState("");
  const [reportStatus, setReportStatus] = useState<"idle" | "submitting" | "sent">("idle");

  const canSubmitReport = desc.trim().length >= 3 || photo != null;
  const coordsLine = useMemo(() => {
    if (!loc.available) return "GPS not available on this device/browser.";
    if (loc.lat == null || loc.lng == null) return "Getting GPS…";
    const acc = loc.accuracyM != null ? ` ±${Math.round(loc.accuracyM)}m` : "";
    return `Lat ${fmtCoord(loc.lat)}  •  Lng ${fmtCoord(loc.lng)}${acc}`;
  }, [loc.accuracyM, loc.available, loc.lat, loc.lng]);

  if (sos.mode === "sent") {
    return (
      <div className={`${styles.root} ${styles.rootSent}`} role="main">
        <div className={styles.confirmCard} aria-label="Distress signal sent">
          <div className={styles.confirmIcon} aria-hidden>
            <CheckCircle2 size={40} />
          </div>
          <div className={styles.confirmTitle}>Distress signal sent</div>
          <div className={styles.confirmBody}>Coast Guard has been notified.</div>
          <div className={styles.confirmTime}>{fmtTime(sos.sentAtIso)}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.root} role="main">
      <div className={styles.center}>
        <button
          type="button"
          className={styles.sosButton}
          onClick={() => setConfirmOpen(true)}
          aria-label="Send SOS"
        >
          <span className={styles.sosIcon} aria-hidden>
            <Siren size={32} />
          </span>
          <span className={styles.sosText}>SOS</span>
        </button>

        {confirmOpen ? (
          <div
            className={styles.modalOverlay}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sos-confirm-title"
            onKeyDown={(e) => {
              if (e.key === "Escape") setConfirmOpen(false);
            }}
          >
            <div className={styles.modal} role="document">
              <div id="sos-confirm-title" className={styles.modalTitle}>
                Confirm SOS
              </div>
              <div className={styles.modalBody}>
                This will send a distress signal. Are you sure you didn’t press it by mistake?
              </div>
              <div className={styles.modalActions}>
                <button type="button" className={styles.modalCancel} onClick={() => setConfirmOpen(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className={styles.modalConfirm}
                  onClick={() => {
                    setConfirmOpen(false);
                    setSos({ mode: "sent", sentAtIso: new Date().toISOString() });
                  }}
                >
                  Send SOS
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className={styles.coords} aria-label="Current GPS coordinates">
          <div className={styles.coordsLabel}>CURRENT GPS</div>
          <div className={styles.coordsValue}>{coordsLine}</div>
          {loc.updatedAt ? <div className={styles.coordsMeta}>Updated {loc.updatedAt.toLocaleTimeString()}</div> : null}
        </div>

        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => setShowReport((v) => !v)}
          aria-expanded={showReport}
        >
          <span className={styles.secondaryIcon} aria-hidden>
            <Flag size={20} />
          </span>
          Report Illegal Fishing
        </button>

        {showReport ? (
          <form
            className={styles.reportCard}
            onSubmit={(e) => {
              e.preventDefault();
              if (!canSubmitReport || reportStatus === "submitting") return;
              setReportStatus("submitting");
              setTimeout(() => {
                setReportStatus("sent");
              }, 700);
            }}
          >
            <div className={styles.reportHeader}>Report</div>

            <label className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.fieldLabelIcon} aria-hidden>
                  <ImagePlus size={16} />
                </span>
                Photo (optional)
              </div>
              <input
                className={styles.fileInput}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
              />
              <div className={styles.hint}>{photo ? photo.name : "You can use camera or gallery."}</div>
            </label>

            <label className={styles.field}>
              <div className={styles.fieldLabel}>Description</div>
              <textarea
                className={styles.textarea}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="What did you see? (boat color, location, nets, time)"
                rows={4}
              />
              <div className={styles.hint}>Keep it short. Location is auto-captured above.</div>
            </label>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={!canSubmitReport || reportStatus === "submitting" || reportStatus === "sent"}
            >
              <span className={styles.submitIcon} aria-hidden>
                {reportStatus === "sent" ? <CheckCircle2 size={18} /> : <Send size={18} />}
              </span>
              {reportStatus === "sent" ? "Submitted" : reportStatus === "submitting" ? "Sending…" : "Submit"}
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}

