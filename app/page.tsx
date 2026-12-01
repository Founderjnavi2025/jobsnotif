
"use client";

import { useRouter } from "next/navigation";

const doors = [
  {
    number: "01",
    icon: "⌕",
    title: "Cari Pekerjaan",
    desc: "Temukan peluang kerja sesuai minat, keahlian, dan bidang yang kamu inginkan.",
    action: "Temukan pekerjaan",
    href: "/auto-find-jobs",
    color: "blue",
  },
  {
    number: "02",
    icon: "▦",
    title: "Rekrut Karyawan",
    desc: "Publikasikan lowongan dan temukan kandidat untuk kebutuhan perusahaan.",
    action: "Kelola rekrutmen",
    href: "/login",
    color: "orange",
  },
  {
    number: "03",
    icon: "✦",
    title: "Tawarkan Jasa",
    desc: "Daftarkan keahlianmu dan dapatkan informasi ketika ada yang membutuhkan jasa.",
    action: "Daftarkan jasa",
    href: "/layanan#alur-penyedia-jasa",
    color: "purple",
  },
  {
    number: "04",
    icon: "⌕",
    title: "Cari Jasa",
    desc: "Buat Scope kebutuhan jasamu secara terstruktur. JobsNotif membantu menyampaikan informasi kepada penyedia jasa yang sesuai.",
    action: "Buat Scope & Cari Jasa",
    href: "/scope",
    color: "green",
  },
];

export default function Home() {
  const router = useRouter();

  return (
    <main className="jn-home">
      <header className="jn-header">
        <a href="/" className="jn-brand">
          <span className="jn-logo">J</span>
          <span>Jobs<span>Notif</span></span>
        </a>

        <nav className="jn-nav">
          <a href="#beranda">Beranda</a>
          <a href="/layanan">Layanan</a>
          <a href="/layanan#cara-kerja">Cara Kerja</a>
        </nav>

        <div className="jn-account">
          <button onClick={() => router.push("/login")}>
            Masuk
          </button>
          <button
            className="jn-register"
            onClick={() => router.push("/register")}
          >
            Daftar Gratis
          </button>
        </div>
      </header>

      <section className="jn-hero" id="beranda">
        <div className="jn-hero-copy">
          <div className="jn-eyebrow">
            <span /> PLATFORM PELUANG KERJA DAN JASA
          </div>

          <h1>
            Ada kebutuhan.
            <br />
            Ada peluang.
            <br />
            <span>Ada JobsNotif.</span>
          </h1>

          <p>
            Hubungkan orang yang membutuhkan dengan orang yang
            memiliki kemampuan. JobsNotif membantu mendistribusikan
            informasi peluang melalui notifikasi.
          </p>

          <div className="jn-hero-actions">
            <button onClick={() => router.push("/auto-find-jobs")}>
              Mulai Cari Peluang <span>↗</span>
            </button>
            <a href="/layanan">Kenali JobsNotif ↓</a>
          </div>

          <div className="jn-trust">
            <span>●</span> Satu platform untuk kerja dan jasa
          </div>
        </div>

        <div className="jn-visual">
          <div className="jn-visual-top">
            <div className="jn-visual-brand">
              <span className="jn-logo">J</span>
              <div>
                <strong>JobsNotif</strong>
                <small>Pusat distribusi peluang</small>
              </div>
            </div>
            <span className="jn-live">● AKTIF</span>
          </div>

          <div className="jn-notification">
            <div className="jn-bell">♧</div>
            <div>
              <small>NOTIFIKASI PELUANG</small>
              <strong>Ada peluang baru untukmu!</strong>
              <p>Informasi sesuai kebutuhan dan keahlianmu.</p>
            </div>
          </div>

          <div className="jn-visual-label">BAGAIMANA JOBSNOTIF BEKERJA?</div>

          <div className="jn-flow">
            <div className="jn-flow-item">
              <span>01</span>
              <div>
                <strong>Ada kebutuhan</strong>
                <small>Seseorang membutuhkan tenaga atau jasa.</small>
              </div>
            </div>
            <div className="jn-flow-line" />
            <div className="jn-flow-item">
              <span>02</span>
              <div>
                <strong>Informasi didistribusikan</strong>
                <small>JobsNotif mengirimkan notifikasi.</small>
              </div>
            </div>
            <div className="jn-flow-line" />
            <div className="jn-flow-item">
              <span>03</span>
              <div>
                <strong>Peluang terhubung</strong>
                <small>Pihak yang sesuai dapat merespons.</small>
              </div>
            </div>
          </div>

          <div className="jn-visual-footer">
            Bukan sekadar mencari. Saatnya terhubung.
          </div>
        </div>
      </section>

      <section className="jn-doors" id="layanan">
        <div className="jn-section-heading">
          <span className="jn-eyebrow">SATU PLATFORM, EMPAT PINTU</span>
          <h2>Kamu datang untuk apa?</h2>
          <p>Pilih kebutuhanmu. Kami arahkan ke layanan yang sesuai.</p>
        </div>

        <div className="jn-door-grid">
          {doors.map((door) => (
            <article className="jn-door" key={door.number}>
              <div className={`jn-door-icon ${door.color}`}>
                {door.icon}
              </div>
              <span className="jn-door-number">{door.number}</span>
              <h3>{door.title}</h3>
              <p>{door.desc}</p>
              <button onClick={() => router.push(door.href)}>
                {door.action} <span>↗</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="jn-how" id="cara-kerja">
        <div>
          <span className="jn-eyebrow">CARA KERJA</span>
          <h2>
            Informasi yang tepat.
            <br />
            Orang yang tepat.
          </h2>
          <p>
            JobsNotif berfokus pada distribusi informasi peluang.
            Ketika kebutuhan dipublikasikan, sistem membantu
            menyampaikan informasi kepada pihak yang relevan.
          </p>
        </div>

        <div className="jn-how-list">
          <div>
            <span>01</span>
            <div>
              <strong>Publikasikan kebutuhan</strong>
              <p>Lowongan kerja atau permintaan layanan.</p>
            </div>
          </div>
          <div>
            <span>02</span>
            <div>
              <strong>Distribusikan notifikasi</strong>
              <p>Informasi peluang diteruskan kepada pihak yang sesuai.</p>
            </div>
          </div>
          <div>
            <span>03</span>
            <div>
              <strong>Hubungkan secara langsung</strong>
              <p>Pihak yang berminat dapat melanjutkan komunikasi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="jn-cta">
        <span className="jn-eyebrow">MULAI DARI SINI</span>
        <h2>Peluang dimulai dari sebuah notifikasi.</h2>
        <p>Temukan pintu yang sesuai dengan kebutuhanmu.</p>
        <button onClick={() => router.push("/register")}>
          Bergabung dengan JobsNotif ↗
        </button>
      </section>

      <footer className="jn-footer">
        <a href="/" className="jn-brand">
          <span className="jn-logo">J</span>
          <span>Jobs<span>Notif</span></span>
        </a>
        <p>Distribusi peluang kerja dan jasa melalui notifikasi.</p>
        <small>© 2026 JobsNotif. Hak cipta dilindungi.</small>
      </footer>

      <style jsx global>{`
        .jn-home {
          color: #17243a;
          background: #fff;
          min-height: 100vh;
          font-family: inherit;
        }
        .jn-header {
          max-width: 1200px;
          margin: auto;
          padding: 18px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .jn-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-size: 23px;
          font-weight: 850;
          color: #17243a;
        }
        .jn-brand > span:last-child > span { color: #f07835; }
        .jn-logo {
          display: grid;
          place-items: center;
          width: 38px;
          height: 38px;
          background: #193b70;
          color: white;
          border-radius: 11px;
          font-weight: 900;
        }
        .jn-nav { display: flex; gap: 30px; }
        .jn-nav a {
          text-decoration: none;
          color: #536177;
          font-size: 14px;
          font-weight: 600;
        }
        .jn-account { display: flex; gap: 10px; }
        .jn-account button {
          border: 0;
          background: transparent;
          padding: 11px 15px;
          font-weight: 700;
          cursor: pointer;
          color: #193b70;
        }
        .jn-account .jn-register {
          background: #193b70;
          color: white;
          border-radius: 9px;
        }
        .jn-hero {
          max-width: 1200px;
          margin: auto;
          padding: 75px 28px 85px;
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          align-items: center;
          gap: 65px;
        }
        .jn-eyebrow {
          font-size: 11px;
          letter-spacing: 1.6px;
          font-weight: 850;
          color: #e87535;
        }
        .jn-eyebrow > span {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #ed813e;
          margin-right: 7px;
        }
        .jn-hero h1 {
          font-size: clamp(42px, 5.5vw, 69px);
          letter-spacing: -3px;
          line-height: 1.08;
          margin: 23px 0;
          font-weight: 900;
        }
        .jn-hero h1 span { color: #e97838; }
        .jn-hero-copy > p {
          max-width: 490px;
          color: #657187;
          line-height: 1.85;
          font-size: 16px;
        }
        .jn-hero-actions {
          display: flex;
          align-items: center;
          gap: 22px;
          margin-top: 28px;
          flex-wrap: wrap;
        }
        .jn-hero-actions button,
        .jn-cta button {
          background: #193b70;
          color: white;
          border: 0;
          padding: 15px 22px;
          border-radius: 9px;
          font-weight: 750;
          cursor: pointer;
        }
        .jn-hero-actions button span { margin-left: 15px; }
        .jn-hero-actions a {
          color: #193b70;
          font-size: 13px;
          text-decoration: none;
          font-weight: 750;
        }
        .jn-trust {
          margin-top: 35px;
          font-size: 12px;
          color: #68758a;
        }
        .jn-trust span { color: #20a779; margin-right: 7px; }
        .jn-visual {
          background: #f2f5fa;
          padding: 25px;
          border-radius: 20px;
          border: 1px solid #e8edf4;
          box-shadow: 0 25px 65px #203c6815;
        }
        .jn-visual-top, .jn-visual-brand {
          display: flex;
          align-items: center;
        }
        .jn-visual-top { justify-content: space-between; }
        .jn-visual-brand { gap: 10px; }
        .jn-visual-brand strong, .jn-visual-brand small {
          display: block;
        }
        .jn-visual-brand small {
          color: #8792a5;
          margin-top: 3px;
          font-size: 11px;
        }
        .jn-live { color: #159b72; font-size: 10px; font-weight: 800; }
        .jn-notification {
          margin: 25px 0;
          padding: 18px;
          display: flex;
          gap: 14px;
          background: white;
          border: 1px solid #e6ebf2;
          border-radius: 13px;
        }
        .jn-bell {
          display: grid;
          place-items: center;
          background: #fff0e7;
          color: #e97838;
          border-radius: 10px;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          font-size: 23px;
        }
        .jn-notification small, .jn-notification strong {
          display: block;
        }
        .jn-notification small {
          font-size: 9px;
          color: #e97838;
          letter-spacing: 1px;
          font-weight: 850;
        }
        .jn-notification strong { font-size: 14px; margin-top: 5px; }
        .jn-notification p {
          color: #7c899b;
          font-size: 11px;
          margin-bottom: 0;
        }
        .jn-visual-label {
          color: #929daf;
          font-size: 9px;
          font-weight: 850;
          letter-spacing: 1.3px;
          margin: 28px 0 16px;
        }
        .jn-flow-item { display: flex; gap: 14px; align-items: center; }
        .jn-flow-item > span, .jn-how-list > div > span {
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          background: #e4ebf7;
          color: #193b70;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 850;
          flex-shrink: 0;
        }
        .jn-flow-item strong, .jn-flow-item small { display: block; }
        .jn-flow-item strong { font-size: 13px; }
        .jn-flow-item small { color: #8590a1; font-size: 11px; margin-top: 4px; }
        .jn-flow-line {
          height: 15px;
          border-left: 1px dashed #b6c4d8;
          margin: 2px 0 2px 17px;
        }
        .jn-visual-footer {
          margin-top: 25px;
          padding-top: 17px;
          border-top: 1px solid #e1e7ef;
          text-align: center;
          color: #193b70;
          font-size: 12px;
          font-weight: 750;
        }
        .jn-doors {
          background: #f7f9fc;
          padding: 85px 28px;
        }
        .jn-section-heading {
          text-align: center;
          max-width: 650px;
          margin: 0 auto 40px;
        }
        .jn-section-heading h2, .jn-how h2 {
          font-size: clamp(30px, 4vw, 43px);
          letter-spacing: -1.5px;
          margin: 15px 0 10px;
        }
        .jn-section-heading p, .jn-how > div > p {
          color: #748096;
          line-height: 1.8;
          font-size: 14px;
        }
        .jn-door-grid {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 17px;
        }
        .jn-door {
          background: white;
          padding: 25px 21px;
          border: 1px solid #e9edf3;
          border-radius: 15px;
          min-height: 245px;
          position: relative;
          transition: transform .2s, box-shadow .2s;
        }
        .jn-door:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 35px #203c6810;
        }
        .jn-door-icon {
          display: grid;
          place-items: center;
          width: 43px;
          height: 43px;
          border-radius: 12px;
          font-size: 23px;
        }
        .jn-door-icon.blue { background: #eaf0ff; color: #2854a0; }
        .jn-door-icon.orange { background: #fff0e6; color: #e87535; }
        .jn-door-icon.purple { background: #f2edff; color: #7954ba; }
        .jn-door-icon.green { background: #e8f7ef; color: #24956c; }
        .jn-door-number {
          position: absolute;
          top: 29px;
          right: 23px;
          color: #aab4c3;
          font-size: 11px;
          font-weight: 800;
        }
        .jn-door h3 { font-size: 17px; margin: 23px 0 9px; }
        .jn-door p {
          color: #788397;
          font-size: 12px;
          line-height: 1.8;
          min-height: 65px;
        }
        .jn-door button {
          padding: 0;
          margin-top: 10px;
          border: 0;
          background: transparent;
          color: #193b70;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
        }
        .jn-door button span { margin-left: 8px; }
        .jn-how {
          max-width: 1100px;
          margin: auto;
          padding: 90px 28px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 70px;
          align-items: center;
        }
        .jn-how > div > p { max-width: 470px; }
        .jn-how-list { display: grid; gap: 25px; }
        .jn-how-list > div { display: flex; gap: 17px; }
        .jn-how-list strong { font-size: 14px; }
        .jn-how-list p {
          color: #8590a1;
          font-size: 12px;
          margin: 6px 0 0;
        }
        .jn-cta {
          background: #193b70;
          color: white;
          padding: 70px 25px;
          text-align: center;
        }
        .jn-cta .jn-eyebrow { color: #ffb17e; }
        .jn-cta h2 {
          max-width: 700px;
          margin: 17px auto;
          font-size: clamp(30px, 4vw, 45px);
          letter-spacing: -1.5px;
        }
        .jn-cta p { color: #d0d9e8; font-size: 14px; }
        .jn-cta button {
          background: #f18443;
          margin-top: 20px;
        }
        .jn-footer {
          max-width: 1200px;
          padding: 30px 28px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }
        .jn-footer p { color: #7c8798; font-size: 12px; }
        .jn-footer > small { color: #929daf; font-size: 11px; }
        @media(max-width: 850px) {
          .jn-hero { gap: 35px; }
          .jn-door-grid { grid-template-columns: repeat(2, 1fr); }
          .jn-nav { gap: 15px; }
        }
        @media(max-width: 640px) {
          .jn-header { padding: 14px 17px; }
          .jn-nav { display: none; }
          .jn-brand { font-size: 20px; }
          .jn-account button { padding: 9px; font-size: 12px; }
          .jn-hero {
            grid-template-columns: 1fr;
            padding: 55px 20px 60px;
            gap: 40px;
          }
          .jn-hero h1 { letter-spacing: -2px; }
          .jn-hero-copy > p { font-size: 14px; }
          .jn-visual { padding: 18px; }
          .jn-doors { padding: 65px 17px; }
          .jn-door-grid { gap: 11px; }
          .jn-door { padding: 18px 14px; min-height: 260px; }
          .jn-door h3 { font-size: 15px; }
          .jn-door p { font-size: 11px; }
          .jn-how {
            grid-template-columns: 1fr;
            gap: 35px;
            padding: 65px 21px;
          }
          .jn-footer {
            padding: 25px 20px;
            justify-content: center;
            text-align: center;
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
}
