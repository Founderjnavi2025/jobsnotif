import Link from "next/link";

const doors = [
  {
    number: "01",
    icon: "🔎",
    title: "Cari Pekerjaan",
    audience: "Untuk pencari kerja",
    description:
      "Pilih bidang pekerjaan dan profesi yang kamu minati. JobsNotif membantu mendistribusikan informasi peluang kerja melalui notifikasi Telegram.",
    steps: [
      "Buka halaman Auto Find Jobs.",
      "Masukkan nama dan pilih minat pekerjaan.",
      "Hubungkan akun Telegram melalui bot JobsNotif.",
      "Tunggu informasi lowongan yang sesuai.",
    ],
    href: "/auto-find-jobs",
    action: "Mulai cari pekerjaan",
  },
  {
    number: "02",
    icon: "🏢",
    title: "Rekrut Karyawan",
    audience: "Untuk perusahaan dan perekrut",
    description:
      "Perusahaan dapat mempublikasikan kebutuhan tenaga kerja, mengelola lowongan, dan menerima informasi kandidat melalui Recruitment Center.",
    steps: [
      "Masuk atau buat akun bisnis.",
      "Lengkapi profil perusahaan.",
      "Buat dan publikasikan lowongan.",
      "Kelola kandidat melalui halaman Manager.",
    ],
    href: "/login",
    action: "Masuk ke layanan bisnis",
  },
  {
    number: "03",
    icon: "🧰",
    title: "Tawarkan Jasa",
    audience: "Untuk teknisi dan penyedia jasa",
    description:
      "Penyedia jasa dapat memperkenalkan keahlian dan kategori layanan yang mereka tawarkan agar berpeluang menerima informasi kebutuhan pelanggan yang relevan.",
    steps: [
      "Kenali kategori jasa yang tersedia.",
      "Daftarkan keahlian dan wilayah layanan.",
      "Aktifkan notifikasi Telegram jika tersedia.",
      "Tinjau undangan peluang yang diterima.",
    ],
    href: "#alur-penyedia-jasa",
    action: "Pelajari alur penyedia jasa",
  },
  {
    number: "04",
    icon: "🛠️",
    title: "Cari Jasa",
    audience: "Untuk pelanggan",
    description:
      "Konsep layanan ini memungkinkan pelanggan menyampaikan kebutuhan jasa secara gratis. Contohnya servis AC, perbaikan listrik, perbaikan mesin, renovasi, atau kebutuhan teknisi lainnya. Formulir pelanggan belum tersedia.",
    steps: [
      "Jelaskan jasa yang sedang dibutuhkan.",
      "Isi informasi kontak dan waktu yang tersedia.",
      "Jika layanan telah diluncurkan, JobsNotif akan mendistribusikan undangan kepada penyedia jasa yang relevan.",
      "Penyedia jasa yang berminat nantinya dapat menghubungi pelanggan secara langsung.",
    ],
    href: "#alur-pelanggan",
    action: "Pelajari alur pelanggan",
  },
];

const extraFaqs = [
  {
    q: "Apakah JobsNotif menjamin saya mendapat pekerjaan atau pelanggan?",
    a: "Tidak. JobsNotif membantu mendistribusikan informasi peluang. Keputusan perekrutan, pemilihan penyedia jasa, dan kesepakatan pekerjaan tetap berada pada pihak terkait.",
  },
  {
    q: "Apakah pembayaran pekerjaan dilakukan melalui JobsNotif?",
    a: "Tidak dalam konsep layanan awal. Pembayaran, harga, jadwal, dan ruang lingkup pekerjaan dibicarakan dan disepakati langsung oleh pelanggan dengan penyedia jasa atau perusahaan dengan pekerja.",
  },
  {
    q: "Apakah layanan Cari Jasa dan Tawarkan Jasa sudah tersedia?",
    a: "Belum. Kedua layanan tersebut masih dalam tahap pengembangan. Halaman ini menjelaskan konsep dan rencana alurnya, bukan formulir pendaftaran atau permintaan jasa yang sudah aktif.",
  },
  {
    q: "Bagaimana cara berhenti menerima notifikasi?",
    a: "Gunakan perintah atau mekanisme pengaturan yang tersedia pada bot jika sudah disediakan. Jika belum tersedia, jangan menganggap pengaturan berhenti otomatis sudah aktif. Pengelolaan preferensi notifikasi akan disempurnakan.",
  },
  {
    q: "Bagaimana menjaga keamanan saat berkomunikasi?",
    a: "Periksa identitas pihak yang menghubungi, jangan membagikan kode OTP atau kata sandi, dan pastikan harga serta ruang lingkup pekerjaan disepakati sebelum memulai pekerjaan.",
  },
];

const faqs = [
  {
    q: "Apa sebenarnya JobsNotif?",
    a: "JobsNotif adalah platform distribusi informasi peluang kerja dan kebutuhan jasa. Platform ini membantu mempertemukan pihak yang memiliki kebutuhan dengan pihak yang memiliki kemampuan melalui sistem notifikasi.",
  },
  {
    q: "Apakah JobsNotif sama dengan aplikasi ojek online?",
    a: "Tidak. JobsNotif bukan layanan transportasi atau pemesanan instan. JobsNotif mendistribusikan informasi peluang. Komunikasi, negosiasi, jadwal, dan kesepakatan dilakukan langsung oleh pihak terkait.",
  },
  {
    q: "Apakah pelanggan harus membayar untuk membuat permintaan jasa?",
    a: "Konsep layanan pelanggan adalah gratis untuk menyampaikan kebutuhan jasa. Biaya jasa dibicarakan langsung antara pelanggan dan penyedia jasa.",
  },
  {
    q: "Apakah pencari kerja dijamin mendapatkan pekerjaan?",
    a: "Tidak. JobsNotif membantu menyampaikan informasi peluang. Seleksi, keputusan perekrutan, dan penerimaan kerja tetap menjadi kewenangan perusahaan.",
  },
  {
    q: "Berapa banyak notifikasi yang diterima?",
    a: "Arah kebijakan JobsNotif adalah maksimal 5 notifikasi per hari untuk setiap penerima agar distribusi tetap wajar dan tidak mengganggu. Saat ini batas harian tersebut belum diterapkan sebagai pembatas otomatis di sistem. Notifikasi dirancang untuk diprioritaskan berdasarkan relevansi minat atau kategori.",
  },
  {
    q: "Mengapa harus mengaktifkan Telegram?",
    a: "Telegram menjadi salah satu saluran pengiriman informasi peluang. Pengguna perlu memulai bot JobsNotif terlebih dahulu agar bot dapat mengirim pesan sesuai ketentuan Telegram.",
  },
  {
    q: "Apakah menerima undangan berarti pasti mendapatkan pekerjaan?",
    a: "Tidak. Menerima undangan hanya menunjukkan minat untuk menindaklanjuti peluang. Kedua pihak tetap perlu berkomunikasi dan mencapai kesepakatan sendiri.",
  },
  {
    q: "Bagaimana dengan harga dan pembayaran jasa?",
    a: "Harga, metode pembayaran, jadwal, dan ruang lingkup pekerjaan disepakati langsung antara pelanggan dan penyedia jasa. JobsNotif tidak menjadi perantara pembayaran dalam konsep layanan awal.",
  },
];

export default function LayananPage() {
  return (
    <main className="service-page">
      <header className="service-header">
        <Link href="/" className="service-brand">
          <span className="service-logo">J</span>
          <span>Jobs<strong>Notif</strong></span>
        </Link>
        <nav>
          <Link href="/">Beranda</Link>
          <a href="#empat-layanan">Layanan</a>
          <a href="#cara-kerja">Cara Kerja</a>
          <a href="#kebijakan-notifikasi">Notifikasi</a>
          <a href="#faq">FAQ</a>
        </nav>
        <Link href="/auto-find-jobs" className="service-header-cta">
          Cari Peluang ↗
        </Link>
      </header>

      <section className="service-hero">
        <div className="service-hero-copy">
          <span className="service-eyebrow">PUSAT INFORMASI JOBSNOTIF</span>
          <h1>
            Kebutuhan bertemu kemampuan.
            <span> Peluang dikirim melalui notifikasi.</span>
          </h1>
          <p>
            JobsNotif membantu menghubungkan pencari kerja dengan perusahaan,
            serta pelanggan yang membutuhkan jasa dengan penyedia jasa yang
            memiliki keahlian.
          </p>
          <div className="service-hero-actions">
            <a href="#empat-layanan">Kenali Semua Layanan ↓</a>
            <Link href="/">Kembali ke Beranda</Link>
          </div>
        </div>
        <div className="service-hero-panel">
          <span>JOBSNОTIF · OPPORTUNITY DISTRIBUTION</span>
          <div className="service-hero-message">
            <span className="service-bell">♧</span>
            <div>
              <small>INFORMASI PELUANG</small>
              <strong>Ada peluang yang sesuai untukmu.</strong>
              <p>Informasi dikirim berdasarkan kategori dan kebutuhan.</p>
            </div>
          </div>
          <div className="service-mini-flow">
            <div><b>01</b><span>Ada kebutuhan</span></div>
            <div><b>02</b><span>Informasi didistribusikan</span></div>
            <div><b>03</b><span>Pihak terkait terhubung</span></div>
          </div>
          <small className="service-panel-foot">
            Satu platform untuk peluang kerja dan jasa.
          </small>
        </div>
      </section>

      <section className="service-intro">
        <span className="service-eyebrow">APA ITU JOBSNOTIF?</span>
        <h2>Bukan sekadar portal lowongan.</h2>
        <p>
          Banyak orang memiliki kemampuan tetapi kesulitan menemukan peluang.
          Di sisi lain, banyak perusahaan dan pelanggan memiliki kebutuhan
          tetapi kesulitan menemukan orang yang tepat.
        </p>
        <p>
          JobsNotif hadir sebagai sarana distribusi informasi. Pihak yang
          membutuhkan menyampaikan kebutuhannya, kemudian informasi dapat
          diteruskan kepada penerima yang sesuai.
        </p>
        <div className="service-principles">
          <div><strong>KEBUTUHAN</strong><span>Ada pekerjaan atau jasa yang dibutuhkan.</span></div>
          <div><strong>RELEVANSI</strong><span>Informasi diarahkan sesuai kategori.</span></div>
          <div><strong>NOTIFIKASI</strong><span>Peluang disampaikan kepada penerima.</span></div>
          <div><strong>KONEKSI</strong><span>Kedua pihak berkomunikasi langsung.</span></div>
        </div>
      </section>

      <section className="service-section" id="empat-layanan">
        <div className="service-section-heading">
          <span className="service-eyebrow">SATU PLATFORM, EMPAT PINTU</span>
          <h2>Pilih layanan sesuai kebutuhanmu.</h2>
          <p>Setiap pengguna memiliki tujuan dan alur penggunaan yang berbeda.</p>
        </div>
        <div className="service-door-grid">
          {doors.map((door) => (
            <article className="service-door" key={door.number}>
              <div className="service-door-top">
                <span>{door.icon}</span>
                <small>{door.number}</small>
              </div>
              <span className="service-audience">{door.audience}</span>
              <span className={`service-availability service-availability-${door.number}`}>
                {door.number === "01" || door.number === "02"
                  ? "LAYANAN TERSEDIA"
                  : "DALAM PENGEMBANGAN"}
              </span>
              <h3>{door.title}</h3>
              <p>{door.description}</p>
              <ol>
                {door.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <a href={door.href}>{door.action} ↗</a>
            </article>
          ))}
        </div>
      </section>

      <section className="service-section service-workflow" id="cara-kerja">
        <div className="service-section-heading">
          <span className="service-eyebrow">BAGAIMANA SISTEM BEKERJA?</span>
          <h2>Dari kebutuhan menjadi peluang.</h2>
          <p>Berikut gambaran proses distribusi informasi di JobsNotif.</p>
        </div>
        <div className="service-workflow-grid">
          <article><b>01</b><h3>Kebutuhan dibuat</h3><p>Perusahaan membuat lowongan atau pelanggan menyampaikan kebutuhan jasa.</p></article>
          <article><b>02</b><h3>Kategori ditentukan</h3><p>Informasi dikelompokkan berdasarkan profesi, minat, atau kategori layanan.</p></article>
          <article><b>03</b><h3>Undangan didistribusikan</h3><p>Sistem mengirim informasi kepada penerima yang relevan melalui saluran yang tersedia.</p></article>
          <article><b>04</b><h3>Penerima merespons</h3><p>Penerima dapat menindaklanjuti peluang sesuai mekanisme layanan.</p></article>
          <article><b>05</b><h3>Komunikasi langsung</h3><p>Kedua pihak membicarakan kebutuhan, kemampuan, jadwal, dan kesepakatan.</p></article>
        </div>
      </section>

      <section className="service-section service-two-columns">
        <article id="alur-penyedia-jasa">
          <span className="service-eyebrow">UNTUK PENYEDIA JASA</span>
          <h2>Keahlianmu bisa menjadi peluang.</h2>
          <p>
            Teknisi AC, tukang listrik, tukang ledeng, mekanik, penjahit,
            teknisi mesin, pekerja renovasi, dan penyedia jasa lainnya dapat
            menjadi bagian dari ekosistem JobsNotif.
          </p>
          <ul>
            <li>Kenalkan kategori keahlian yang dimiliki.</li>
            <li>Tentukan wilayah layanan yang dapat dijangkau.</li>
            <li>Aktifkan saluran notifikasi jika pendaftaran tersedia.</li>
            <li>Tinjau peluang sebelum memutuskan menerima.</li>
            <li>Hubungi pelanggan dan sepakati pekerjaan secara langsung.</li>
          </ul>
          <p className="service-note">
            Pendaftaran dan distribusi penyedia jasa merupakan bagian layanan
            yang perlu diaktifkan melalui pengembangan berikutnya.
          </p>
        </article>
        <article id="alur-pelanggan">
          <span className="service-eyebrow">UNTUK PELANGGAN</span>
          <h2>Sampaikan kebutuhan. Tunggu dihubungi.</h2>
          <p>
            Ketika AC rusak, instalasi listrik bermasalah, mesin perlu
            diperbaiki, atau rumah membutuhkan renovasi, pelanggan dapat
            menyampaikan kebutuhan agar peluang tersebut dapat diteruskan
            kepada penyedia jasa yang relevan.
          </p>
          <ul>
            <li>Jelaskan jenis jasa yang dibutuhkan.</li>
            <li>Berikan nama dan nomor kontak yang dapat dihubungi.</li>
            <li>Jelaskan lokasi atau wilayah pekerjaan.</li>
            <li>Sampaikan waktu yang tersedia untuk menerima teknisi.</li>
            <li>Diskusikan harga dan pekerjaan langsung dengan penyedia jasa.</li>
          </ul>
          <p className="service-note">
            Pembuatan permintaan jasa untuk pelanggan dirancang gratis.
            Formulir permintaan akan tersedia setelah alur layanan diluncurkan.
          </p>
        </article>
      </section>

      <section className="service-notification" id="kebijakan-notifikasi">
        <div>
          <span className="service-eyebrow">KEBIJAKAN NOTIFIKASI</span>
          <h2>Informasi secukupnya. Bukan spam.</h2>
          <p>
            Arah kebijakan JobsNotif adalah maksimal lima notifikasi per hari untuk setiap penerima. Tujuannya menjaga agar pesan tetap terukur dan tidak membanjiri Telegram. Batas harian ini belum diterapkan sebagai pembatas otomatis di sistem distribusi.
          </p>
        </div>
        <div className="service-limit">
          <strong>5</strong>
          <span>TARGET KEBIJAKAN</span>
          <small>target per penerima / hari</small>
        </div>
        <ul>
          <li>Notifikasi diarahkan berdasarkan relevansi.</li>
          <li>Pengguna harus mengaktifkan bot Telegram terlebih dahulu.</li>
          <li>Pesan dikirim untuk menyampaikan peluang, bukan menjamin hasil.</li>
          <li>Pengguna dapat menghentikan interaksi melalui mekanisme yang disediakan ketika fitur pengelolaan bot tersedia.</li>
        </ul>
      </section>

      <section className="service-section">
        <div className="service-section-heading">
          <span className="service-eyebrow">BIAYA DAN KESEPAKATAN</span>
          <h2>Siapa membayar apa?</h2>
        </div>
        <div className="service-cost-grid">
          <article><h3>Pencari kerja</h3><strong>Gratis untuk pendaftaran notifikasi</strong><p>Informasi peluang tidak berarti jaminan diterima bekerja.</p></article>
          <article><h3>Perusahaan</h3><strong>Layanan rekrutmen</strong><p>Ketentuan harga dan penggunaan layanan perusahaan akan diinformasikan secara transparan sebelum fitur berbayar diberlakukan.</p></article>
          <article><h3>Pelanggan jasa</h3><strong>Gratis menyampaikan kebutuhan</strong><p>Biaya pekerjaan disepakati langsung dengan penyedia jasa.</p></article>
          <article><h3>Penyedia jasa</h3><strong>Akses peluang</strong><p>Model keanggotaan atau akses berbayar masih perlu ditetapkan sebelum diberlakukan.</p></article>
        </div>
      </section>

      <section className="service-section service-responsibility">
        <span className="service-eyebrow">KEAMANAN DAN TANGGUNG JAWAB</span>
        <h2>Hubungan yang jelas dan transparan.</h2>
        <div className="service-responsibility-grid">
          <article><h3>Data pengguna</h3><p>Berikan informasi yang benar. Nomor kontak digunakan untuk menindaklanjuti peluang atau kebutuhan yang disampaikan.</p></article>
          <article><h3>Verifikasi pihak terkait</h3><p>Periksa identitas, kemampuan, dan detail pekerjaan sebelum membuat kesepakatan.</p></article>
          <article><h3>Kesepakatan langsung</h3><p>Harga, pembayaran, jadwal, dan ruang lingkup pekerjaan disetujui langsung oleh kedua pihak.</p></article>
          <article><h3>Tidak ada jaminan hasil</h3><p>JobsNotif mendistribusikan informasi peluang, bukan menjamin pekerjaan, pendapatan, atau keberhasilan transaksi.</p></article>
        </div>
      </section>

      <section className="service-section service-faq" id="faq">
        <div className="service-section-heading">
          <span className="service-eyebrow">PERTANYAAN UMUM</span>
          <h2>Masih ada yang ingin diketahui?</h2>
        </div>
        <div className="service-faq-list">
          {[...faqs, ...extraFaqs].map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}<span>＋</span></summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-final-cta">
        <span className="service-eyebrow">MULAI DARI KEBUTUHANMU</span>
        <h2>Sekarang kamu tahu cara kerja JobsNotif.</h2>
        <p>Pilih jalur yang sesuai dan mulai jelajahi layanan yang tersedia.</p>
        <div>
          <Link href="/auto-find-jobs">Cari Pekerjaan ↗</Link>
          <Link href="/login">Layanan Perusahaan ↗</Link>
        </div>
      </section>

      <footer className="service-footer">
        <Link href="/">Jobs<strong>Notif</strong></Link>
        <span>Platform Distribusi Peluang Kerja dan Jasa · © 2026</span>
      </footer>
    </main>
  );
}
