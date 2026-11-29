"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const interestGroups = [
  {
    id: "technology",
    label: "Teknologi & IT",
    options: ["Software Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Mobile Developer", "UI/UX Designer", "Data Analyst", "AI Engineer", "Cyber Security", "IT Support"]
  },
  {
    id: "business",
    label: "Bisnis & Manajemen",
    options: ["Business Development", "Project Manager", "Product Manager", "Business Analyst", "Operations Manager", "Admin", "Sekretaris"]
  },
  {
    id: "marketing",
    label: "Marketing & Kreatif",
    options: ["Digital Marketing", "Social Media Specialist", "SEO Specialist", "Graphic Designer", "Content Creator", "Video Editor", "Copywriter"]
  },
  {
    id: "finance",
    label: "Keuangan & Akuntansi",
    options: ["Accountant", "Finance Staff", "Tax Specialist", "Auditor", "Financial Analyst"]
  },
  {
    id: "sales",
    label: "Penjualan & Layanan Pelanggan",
    options: ["Sales Executive", "Sales Manager", "Customer Service", "Call Center", "Account Executive"]
  },
  {
    id: "engineering",
    label: "Teknik & Manufaktur",
    options: ["Mechanical Engineer", "Electrical Engineer", "Quality Control", "Production Staff", "Machine Operator", "Technician"]
  },
  {
    id: "general",
    label: "Umum & Lainnya",
    options: ["Human Resources", "Recruitment", "Warehouse Staff", "Logistics", "Driver", "Security", "Internship"]
  }
];

export default function AutoFindJobsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [saving, setSaving] = useState(false);
  const [token, setToken] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [status, setStatus] = useState("");

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();

    return interestGroups.map(group => ({
      ...group,
      options: group.options.filter(option =>
        !q ||
        option.toLowerCase().includes(q) ||
        group.label.toLowerCase().includes(q)
      )
    })).filter(group => group.options.length > 0);
  }, [search]);

  function toggleInterest(id: string) {
    setSelected(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  function handleToken(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token.trim()) return;
    router.push(`/detail/${encodeURIComponent(token.trim())}`);
  }

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (saving) return;

    if (fullName.trim().length < 2) {
      setStatus("Masukkan nama lengkap terlebih dahulu.");
      return;
    }

    if (selected.length === 0) {
      setStatus("Pilih minimal satu minat pekerjaan.");
      return;
    }

    const formData = new FormData(e.currentTarget);

    setSaving(true);
    setStatus("Menyimpan pendaftaran...");

    try {
      const response = await fetch("/api/candidates/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          whatsapp: String(formData.get("whatsapp") || "").trim(),
          interests: selected,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.telegramUrl) {
        setStatus(result.error || "Pendaftaran gagal. Silakan coba lagi.");
        setSaving(false);
        return;
      }

      setStatus("Pendaftaran tersimpan. Menghubungkan ke Telegram...");
      window.location.assign(result.telegramUrl);
    } catch {
      setStatus("Tidak dapat menghubungi server. Periksa koneksi lalu coba lagi.");
      setSaving(false);
    }
  }

  return (
    <main className="afj-page">
      <header className="afj-header">
        <Link href="/" className="afj-logo">
          jobs<strong>notif</strong>
          <span>Notifikasi Lowongan AI</span>
        </Link>

        <div className="afj-header-label">
          PORTAL KANDIDAT
        </div>
      </header>

      <section className="afj-hero">
        <div className="afj-hero-content">
          <span className="afj-eyebrow">
            <span className="afj-live-dot" />
            NOTIFIKASI LOWONGAN UNTUK SETIAP PELUANG
          </span>

          <h1>
            Peluang berikutmu,
            <span> dikirim langsung kepadamu.</span>
          </h1>

          <p>
            Pilih pekerjaan yang kamu minati. JobsNotif membantu
            kamu menemukan peluang dan menerima notifikasi
            lowongan melalui Telegram.
          </p>

          <div className="afj-hero-points">
            <span>✓ Notifikasi lowongan yang dipersonalisasi</span>
            <span>✓ Pilih minatmu sendiri</span>
            <span>✓ Notifikasi Telegram yang sederhana</span>
          </div>
        </div>

        <div className="afj-token-card">
          <div className="afj-token-icon">🎫</div>
          <div>
            <span className="afj-token-label">PUNYA TOKEN LOWONGAN?</span>
            <h2>Sudah menerima token lowongan?</h2>
            <p>Masukkan token yang diberikan perekrut untuk melihat detail lowonganmu.</p>
          </div>

          <form onSubmit={handleToken} className="afj-token-form">
            <input
              value={token}
              onChange={e => setToken(e.target.value)}
              placeholder="Contoh: JN-8K2J9"
              required
            />
            <button type="submit">Cari <span>→</span></button>
          </form>

          <div className="afj-token-note">
            <span>🔒</span> Gunakan token yang diberikan oleh perusahaan.
          </div>
        </div>
      </section>

      <section className="afj-workspace">
        <div className="afj-section-heading">
          <div>
            <span className="afj-section-kicker">PANDUAN PENGGUNAAN</span>
            <h2>Mulai menggunakan JobsNotif.</h2>
            <p>Ikuti langkah sederhana berikut untuk menemukan peluang kerja.</p>
          </div>
          <div className="afj-free-label">GRATIS UNTUK KANDIDAT</div>
        </div>

        <div className="afj-guide-grid">
          <article className="afj-guide-card">
            <span className="afj-guide-number">01</span>
            <div className="afj-guide-icon">🎯</div>
            <h3>Pilih minat pekerjaan</h3>
            <p>Tentukan posisi atau bidang pekerjaan yang ingin kamu ikuti.</p>
          </article>

          <article className="afj-guide-card">
            <span className="afj-guide-number">02</span>
            <div className="afj-guide-icon">✈️</div>
            <h3>Hubungkan Telegram</h3>
            <p>Aktifkan bot JobsNotif agar dapat menerima notifikasi peluang.</p>
          </article>

          <article className="afj-guide-card">
            <span className="afj-guide-number">03</span>
            <div className="afj-guide-icon">🔔</div>
            <h3>Tunggu informasi peluang</h3>
            <p>Notifikasi dikirim berdasarkan minat pekerjaan yang kamu daftarkan.</p>
          </article>
        </div>

        <div className="afj-guide-action">
          <div>
            <strong>Siap menerima informasi lowongan?</strong>
            <p>Pendaftaran kandidat gratis. Siapkan nama dan pilihan pekerjaanmu.</p>
          </div>
          <button
            type="button"
            className="afj-guide-button"
            onClick={() => setShowForm(current => !current)}
          >
            {showForm ? "Tutup Formulir" : "Daftar Notifikasi"}
            <span>{showForm ? "↑" : "→"}</span>
          </button>
        </div>

        {showForm && (
        <div className="afj-form-card">
          <div className="afj-form-top">
            <div>
              <span className="afj-step">01 — PROFILMU</span>
                <h3>Daftar untuk notifikasi lowongan</h3>
                <p>Masukkan namamu dan preferensi. Hubungkan Telegram di langkah berikutnya.</p>
            </div>
            <div className="afj-telegram-icon">✈</div>
          </div>

          <form onSubmit={handleSubscribe}>
            <label className="afj-label" htmlFor="fullName">Nama Lengkap</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                className="afj-input"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="Nama lengkapmu"
                minLength={2}
                maxLength={100}
                autoComplete="name"
                required
              />
              <p className="afj-help">Akun Telegrammu akan terhubung secara aman setelah pendaftaran.</p>

              <label className="afj-label afj-whatsapp-label" htmlFor="whatsapp">
              Nomor WhatsApp <span>(Opsional)</span>
            </label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              className="afj-input"
              placeholder="Contoh: +62 812..."
            />
            <p className="afj-help">Opsional. Tambahkan nomor WhatsApp jika kamu ingin menyediakan saluran kontak tambahan.</p>

            <div className="afj-divider" />

            <div className="afj-interest-heading">
              <div>
                <span className="afj-step">02 — PREFERENSI PEKERJAAN</span>
                <h3>Pekerjaan seperti apa yang kamu cari?</h3>
                <p>Pilih satu atau lebih posisi yang kamu minati.</p>
              </div>
              <span className="afj-selected-count">{selected.length} dipilih</span>
            </div>

            <div className="afj-search-wrap">
              <span>⌕</span>
              <input
                type="search"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Cari judul pekerjaan, keahlian, atau kategori..."
              />
            </div>

            <div className="afj-groups">
              {filteredGroups.map(group => (
                <details key={group.id} className="afj-group">
                  <summary>
                    <span className="afj-group-plus">+</span>
                    <span>{group.label}</span>
                    <span className="afj-group-count">{group.options.length}</span>
                    <span className="afj-chevron">⌄</span>
                  </summary>

                  <div className="afj-options">
                    {group.options.map(option => {
                      const id = `${group.id}::${option}`;
                      const checked = selected.includes(id);

                      return (
                        <label
                          key={id}
                          className={`afj-option ${checked ? "is-selected" : ""}`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleInterest(id)}
                          />
                          <span>{option}</span>
                        </label>
                      );
                    })}
                  </div>
                </details>
              ))}

              {filteredGroups.length === 0 && (
                <div className="afj-empty">
                  Tidak ada minat pekerjaan yang cocok.
                </div>
              )}
            </div>

            {selected.length > 0 && (
              <div className="afj-selected-box">
                <div className="afj-selected-top">
                  <strong>MINAT YANG KAMU PILIH</strong>
                  <button type="button" onClick={() => setSelected([])}>
                    Hapus semua
                  </button>
                </div>
                <div className="afj-chips">
                  {selected.map(id => {
                    const option = id.split("::").slice(1).join("::");
                    return (
                      <button type="button" key={id} onClick={() => toggleInterest(id)}>
                        {option} <span>×</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="afj-divider" />

            {status && <div className="afj-status">{status}</div>}

            <button
              type="submit"
              className="afj-submit"
              disabled={saving || selected.length === 0}
            >
              {saving ? "Mendaftar..." : "Lanjut ke Telegram"}
              <span>→</span>
            </button>

            <p className="afj-privacy">
              Informasimu hanya digunakan untuk mengelola preferensi notifikasi lowonganmu.
            </p>
          </form>
        </div>
        )}
      </section>

      <footer className="afj-footer">
        <Link href="/">jobs<strong>notif</strong></Link>
        <span>Notifikasi Lowongan AI · © 2026 JobsNotif</span>
      </footer>
    </main>
  );
}
