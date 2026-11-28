"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

function JobDetailContent() {
  const params = useParams<{ token: string }>();
  const token = decodeURIComponent(params.token || "");

  const applyRef = useRef<HTMLDivElement>(null);
  const [welcome, setWelcome] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [debugTxt, setDebugTxt] = useState("");
  const [hashKey, setHashKey] = useState("");
  const [hashKeyStatus, setHashKeyStatus] = useState<
    "empty" | "checking" | "valid" | "invalid"
  >("empty");
  const [hashKeyMessage, setHashKeyMessage] = useState("");
  const [formValid, setFormValid] = useState(false);

  useEffect(() => {
    const value = hashKey.trim();

    if (!value) {
      setHashKeyStatus("empty");
      setHashKeyMessage("");
      return;
    }

    setHashKeyStatus("checking");
    setHashKeyMessage("Memeriksa HashKey...");

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      try {
        const response = await fetch("/api/applications/check-hashkey", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            token,
            hash_key: value,
          }),
          signal: controller.signal,
        });

        const result = await response.json();

        if (result.valid) {
          setHashKeyStatus("valid");
          setHashKeyMessage("HashKey valid untuk vacancy ini. Bisa melamar.");
        } else {
          setHashKeyStatus("invalid");
          setHashKeyMessage(result.error || "HashKey tidak valid.");
        }
      } catch (error) {
        if (controller.signal.aborted) return;

        setHashKeyStatus("invalid");
        setHashKeyMessage("Tidak dapat memeriksa HashKey. Coba lagi.");
      }
    }, 450);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [hashKey, token]);

  function goToApply() {
    setWelcome(false);
    setTimeout(() => {
      applyRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  }

  function chooseFile(selected?: File) {
    if (!selected) return;

    if (selected.type !== "application/pdf") {
      setError("Please upload a PDF document.");
      setFile(null);
      return;
    }

    setError("");
    setFile(selected);
  }

  async function submitApplication(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (hashKeyStatus !== "valid") {
      setError("HashKey harus valid sebelum melamar.");
      return;
    }

    if (!file) {
      setError("Please upload your CV before submitting.");
      return;
    }

    setError("");
    setUploading(true);

    let debugLines = "";
    debugLines += `===== SUBMIT ${new Date().toISOString()} =====\n`;
    debugLines += `endpoint: /api/applications\n`;
    debugLines += `file_name: ${file?.name}\n`;
    debugLines += `file_size: ${file?.size}\n`;

    try {
      const storageKey = "jobsnotif_browser_upload_key";
      let browserKey = localStorage.getItem(storageKey);

      if (!browserKey) {
        browserKey = crypto.randomUUID().replace(/-/g, "");
        localStorage.setItem(storageKey, browserKey);
      }

      const formData = new FormData(e.currentTarget);
      formData.append("token", token);
      formData.append("browser_key", browserKey);
      formData.append("cv", file);

      const response = await fetch("/api/applications", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      debugLines += `http_status: ${response.status} ok=${response.ok}\n`;
      debugLines += `response_body: ${JSON.stringify(result).slice(0, 2000)}\n`;
      debugLines += `has_application_id: ${!!result?.application_id}\n`;
      debugLines += `application_id: ${result?.application_id || "TIDAK ADA"}\n`;

      setDebugTxt(debugLines);
      console.log(debugLines);

      if (!response.ok) {
        setError(result.error || "Failed to submit application.");
        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      debugLines += `FETCH_ERROR: ${err?.message}\n`;
      setDebugTxt(debugLines);
      console.log(debugLines);

      console.error("Submit application error:", err);
      setError("Connection failed. Please try again.");
    } finally {
      setUploading(false);
    }
  }

  function downloadDebug() {
    if (!debugTxt) return;

    const blob = new Blob([debugTxt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = "frontend-debug.txt";
    a.click();

    URL.revokeObjectURL(url);
  }

  if (submitted) {
    return (
      <main className="job-detail-page">
        <div className="job-success">
          <div className="job-success-icon">✓</div>
          <span className="job-detail-eyebrow">APPLICATION COMPLETED</span>
          <h1>Congratulations!</h1>
          <p>Your application has been submitted successfully.</p>
          <div className="job-success-card">
            <strong>What happens next?</strong>
            <p>Your application is now waiting for the company to review.</p>
            <span>Vacancy token: {token}</span>
            <span>Document: {file?.name}</span>
          </div>
          <Link href="/auto-find-jobs" className="job-detail-back">
            Back to JobsNotif
          </Link>

          {debugTxt && (
            <button
              type="button"
              onClick={downloadDebug}
              style={{
                marginTop: 12,
                fontSize: 12,
                textDecoration: "underline",
                opacity: 0.7,
              }}
            >
              Download Debug TXT
            </button>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="job-detail-page">
      <header className="job-detail-header">
        <Link href="/" className="job-detail-brand">
          <span>J</span> JobsNotif
        </Link>
        <span className="job-detail-header-label">JOB OPPORTUNITY</span>
      </header>

      <div className="job-detail-container">
        <Link href="/auto-find-jobs" className="job-detail-back">
          ← Back to Search
        </Link>

        <div className="job-detail-token">
          <span>VACANCY TOKEN</span>
          <strong>{token}</strong>
        </div>

        <section className="job-detail-card">
          <span className="job-detail-eyebrow">JOB OPPORTUNITY</span>
          <h1>Frontend Developer</h1>
          <p className="job-detail-company">Company Name · Technology</p>

          <div className="job-detail-tags">
            <span>Full-time</span>
            <span>Remote</span>
            <span>Entry - Mid Level</span>
          </div>

          <div className="job-detail-section">
            <h2>Job Description</h2>
            <p>
              We are looking for a Frontend Developer to build and maintain
              modern, responsive web applications and deliver excellent
              user experiences.
            </p>
          </div>

          <div className="job-detail-section">
            <h2>Responsibilities</h2>
            <ul>
              <li>Develop and maintain responsive web interfaces.</li>
              <li>Work with designers and backend developers.</li>
              <li>Improve application performance and usability.</li>
            </ul>
          </div>

          <div className="job-detail-section">
            <h2>Qualifications</h2>
            <ul>
              <li>Experience with JavaScript and modern web technologies.</li>
              <li>Knowledge of React or Next.js.</li>
              <li>Good communication and problem-solving skills.</li>
            </ul>
          </div>

          <div className="job-detail-section">
            <h2>Technical Skills</h2>
            <div className="job-detail-tags">
              <span>JavaScript</span>
              <span>React</span>
              <span>Next.js</span>
              <span>CSS</span>
            </div>
          </div>

          <div className="job-detail-section">
            <h2>Salary & Compensation</h2>
            <p>Salary information provided by the company.</p>
          </div>

          <button
            type="button"
            className="job-detail-bottom-apply"
            onClick={goToApply}
          >
            Apply for This Job <span>→</span>
          </button>
        </section>

        <section className="job-apply-section" ref={applyRef}>
          <span className="job-detail-eyebrow">APPLICATION FORM</span>
          <h2>Apply for This Job</h2>
          <p>Upload your CV in PDF format to submit your application.</p>

          <form
            onSubmit={submitApplication}
            onInput={(e) => setFormValid(e.currentTarget.checkValidity())}
          >
            <div className="job-application-fields">
              <div className="job-form-group">
                <div className="job-form-group-heading">
                  <span>01</span>
                  <div><strong>Invitation Access</strong><small>Masukkan kode undangan dari perusahaan</small></div>
                </div>
              <label className="job-form-hashkey">
                HashKey Undangan *
                <input
                  type="text"
                  name="hash_key"
                  value={hashKey}
                  onChange={(e) => setHashKey(e.target.value)}
                  placeholder="Masukkan HashKey dari undangan"
                  autoComplete="off"
                  required
                />
                <small
                  style={{
                    display: "block",
                    marginTop: 8,
                    color:
                      hashKeyStatus === "valid"
                        ? "#16803c"
                        : hashKeyStatus === "invalid"
                          ? "#c62828"
                          : "#777",
                  }}
                >
                  {hashKeyMessage || "HashKey akan diperiksa otomatis."}
                </small>
              </label>
              </div>

              <div className="job-form-group">
                <div className="job-form-group-heading">
                  <span>02</span>
                  <div><strong>Personal Information</strong><small>Informasi dasar untuk menghubungi Anda</small></div>
                </div>
              <label>
                Nama Lengkap *
                <input
                  type="text"
                  name="applicant_name"
                  placeholder="Nama sesuai identitas"
                  autoComplete="name"
                  required
                />
              </label>

              <label>
                Nomor WhatsApp *
                <input
                  type="tel"
                  name="applicant_whatsapp"
                  placeholder="08xxxxxxxxxx"
                  autoComplete="tel"
                  required
                />
              </label>

              <label>
                Kota *
                <input
                  type="text"
                  name="applicant_city"
                  placeholder="Contoh: Bandung"
                  autoComplete="address-level2"
                  required
                />
              </label>

              <label>
                Daerah / Provinsi *
                <input
                  type="text"
                  name="applicant_region"
                  placeholder="Contoh: Jawa Barat"
                  autoComplete="address-level1"
                  required
                />
              </label>
              </div>

              <div className="job-form-group">
                <div className="job-form-group-heading">
                  <span>03</span>
                  <div><strong>Professional Profile</strong><small>Ceritakan minat dan kemampuan Anda</small></div>
                </div>
              <label>
                Minat Pekerjaan *
                <input
                  type="text"
                  name="applicant_interest"
                  placeholder="Contoh: Staff produksi"
                  required
                />
              </label>

              <label>
                Pendidikan Terakhir *
                <select name="applicant_education" required defaultValue="">
                  <option value="" disabled>Pilih pendidikan</option>
                  <option value="SD">SD</option>
                  <option value="SMP">SMP</option>
                  <option value="SMA/SMK">SMA / SMK</option>
                  <option value="Diploma">Diploma</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </label>

              <label>
                Keahlian *
                <textarea
                  name="applicant_skills"
                  placeholder="Tuliskan keahlian yang dimiliki"
                  rows={4}
                  required
                />
              </label>
              </div>
            </div>

            <div className="job-form-group job-form-cv-group">
              <div className="job-form-group-heading">
                <span>04</span>
                <div><strong>CV Document</strong><small>Unggah CV untuk melengkapi lamaran</small></div>
              </div>
            <label className="job-upload-box">
              <span className="job-upload-icon">↑</span>
              <strong>Upload Your CV</strong>
              <span>Choose a PDF file from your device</span>
              <input
                type="file"
                accept="application/pdf"
                required
                onChange={(e) => {
                  chooseFile(e.target.files?.[0]);
                  setFormValid(e.currentTarget.form?.checkValidity() ?? false);
                }}
              />
              {file && (
                <span className="job-upload-selected">
                  ✓ {file.name}
                </span>
              )}
            </label>
            </div>

            {error && <p className="job-detail-error">{error}</p>}

            <button
              type="submit"
              className="job-detail-submit"
              disabled={
                uploading ||
                !formValid ||
                hashKeyStatus !== "valid" ||
                !file
              }
            >
              {uploading ? "Uploading CV..." : "Submit Application"}
              {!uploading && <span> →</span>}
            </button>
          </form>

          {debugTxt && (
            <button
              type="button"
              onClick={downloadDebug}
              style={{
                marginTop: 12,
                fontSize: 12,
                textDecoration: "underline",
                opacity: 0.7,
              }}
            >
              Download Debug TXT
            </button>
          )}

          <p className="job-detail-privacy">
            Your CV will be provided to the recruiting company.
          </p>
        </section>

        <footer className="job-detail-footer">
          JobsNotif · AI Job Alerts
        </footer>
      </div>

      {!welcome && !submitted && (
        <button
          type="button"
          className="job-floating-apply"
          onClick={goToApply}
        >
          Apply Now →
        </button>
      )}

      {welcome && (
        <div className="job-welcome-overlay">
          <div className="job-welcome-box">
            <span className="job-welcome-icon">✦</span>
            <span className="job-detail-eyebrow">YOUR NEXT OPPORTUNITY</span>
            <h2>Ready to Apply?</h2>
            <p>
              This opportunity could be your next career move.
              Submit your CV and let the company discover you.
            </p>
            <button type="button" onClick={goToApply}>
              APPLY NOW <span>→</span>
            </button>
            <span className="job-welcome-caption">
              Tap to continue
            </span>
          </div>
        </div>
      )}
    </main>
  );
}

export default function JobDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="job-detail-page">
          <div className="job-detail-container">
            Loading job details...
          </div>
        </main>
      }
    >
      <JobDetailContent />
    </Suspense>
  );
}
