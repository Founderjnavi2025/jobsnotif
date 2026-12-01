"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";

type Answers = Record<string, any>;
type ScopeRecord = {
  id: string;
  public_data: { category_id?: string; service_id?: string; answers?: Answers; perlu_survei?: boolean };
  status: string;
  consent_status: string;
  created_at: string;
  updated_at?: string;
};

const initialAnswers: Answers = {
  lokasi: {},
  kontak: {},
  jadwal: {},
  belum_diukur: false,
};

const jobs = [
  { value: "buat_baru", label: "Membuat pagar baru" },
  { value: "perbaikan", label: "Memperbaiki pagar yang rusak" },
  { value: "modifikasi", label: "Mengubah atau menambah bagian pagar" },
  { value: "bongkar_ganti", label: "Membongkar dan mengganti pagar lama" },
];
const urgency = [
  { value: "santai", label: "Tidak terburu-buru" },
  { value: "secepatnya", label: "Ingin segera dikerjakan" },
  { value: "darurat", label: "Ada kondisi berbahaya atau mendesak" },
];
const danger = [
  ["tidak_ada", "Tidak ada yang diketahui"], ["struktur_miring", "Pagar atau struktur terlihat miring"],
  ["struktur_rawan_roboh", "Ada risiko roboh"], ["kabel_listrik", "Ada kabel listrik di sekitar"],
  ["area_sulit", "Area kerja sulit atau berbahaya"], ["lainnya", "Kondisi lainnya"], ["belum_tahu", "Belum tahu"],
];
const times = [["pagi", "Pagi"], ["siang", "Siang"], ["sore", "Sore"], ["fleksibel", "Fleksibel"]];
const flexibility = [["tanggal_pasti", "Tanggal tersebut harus dipenuhi"], ["bisa_dibicarakan", "Bisa dibicarakan dengan teknisi"]];
const access = [["mudah", "Mudah, kendaraan bisa mendekat"], ["gang_sedang", "Melalui gang sedang"], ["gang_sempit", "Melalui gang sempit"], ["tangga", "Harus melalui tangga"], ["akses_terbatas", "Akses sangat terbatas"], ["belum_tahu", "Belum tahu"]];
const electricity = [["listrik_pelanggan", "Tersedia listrik dari lokasi"], ["generator_teknisi", "Teknisi perlu membawa generator"], ["tidak_ada", "Tidak tersedia listrik"], ["belum_tahu", "Belum tahu"]];
const obstacles = [["kendaraan", "Ada kendaraan atau barang di sekitar"], ["ruang_sempit", "Ruang kerja sempit"], ["atap_tertutup", "Area tertutup atau beratap"], ["penghuni", "Ada penghuni atau aktivitas di sekitar"], ["tidak_ada", "Tidak ada hambatan yang diketahui"], ["belum_tahu", "Belum tahu"]];
const materials = [["besi_hollow", "Besi hollow"], ["besi_pipa", "Besi pipa"], ["besi_siku", "Besi siku"], ["besi_plat", "Besi plat"], ["kombinasi", "Kombinasi beberapa material"], ["belum_tahu", "Belum tahu, minta rekomendasi"]];
const repairParts = [["engsel", "Engsel"], ["rel", "Rel atau roda"], ["rangka", "Rangka pagar"], ["besi_patah", "Besi patah"], ["karat", "Karat atau keropos"], ["kunci", "Kunci atau pengunci"], ["lainnya", "Bagian lainnya"], ["belum_tahu", "Belum tahu bagian yang rusak"]];
const modificationParts = [["tinggi", "Menambah atau mengurangi tinggi"], ["lebar", "Mengubah lebar"], ["pintu", "Menambah atau mengubah pintu"], ["ornamen", "Menambah ornamen"], ["pengunci", "Mengubah pengunci"], ["rangka", "Mengubah rangka"], ["lainnya", "Bagian lainnya"], ["belum_tahu", "Belum tahu"]];

function getPath(obj: Answers, path: string) {
  return path.split(".").reduce((v, k) => (v == null ? undefined : v[k]), obj);
}
function setPath(obj: Answers, path: string, value: any): Answers {
  const next = { ...obj };
  const keys = path.split(".");
  let cursor: any = next;
  let old: any = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    cursor[keys[i]] = { ...(old?.[keys[i]] ?? {}) };
    cursor = cursor[keys[i]];
    old = old?.[keys[i]];
  }
  cursor[keys[keys.length - 1]] = value;
  return next;
}
function has(value: any, item: string) {
  return Array.isArray(value) && value.includes(item);
}
function Field({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="block space-y-2"><span className="block text-sm font-semibold text-slate-800">{label}</span>{children}{hint && <span className="block text-xs text-slate-500">{hint}</span>}</label>;
}
const inputClass = "w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-200";
function TextField({ label, value, onChange, placeholder, type = "text", required = false, hint }: any) {
  return <Field label={label} hint={hint}><input className={inputClass} type={type} required={required} value={value ?? ""} placeholder={placeholder ?? ""} onChange={e => onChange(e.target.value)} /></Field>;
}
function SelectField({ label, value, onChange, options, required = false }: any) {
  return <Field label={label}><select className={inputClass} required={required} value={value ?? ""} onChange={e => onChange(e.target.value)}><option value="">Pilih jawaban</option>{options.map(([v, l]: string[]) => <option key={v} value={v}>{l}</option>)}</select></Field>;
}
function MultiField({ label, value, onChange, options }: any) {
  const selected = Array.isArray(value) ? value : [];
  return <Field label={label}><div className="grid gap-2 sm:grid-cols-2">{options.map(([v, l]: string[]) => <label key={v} className="flex items-start gap-2 rounded-xl border border-slate-200 p-3 text-sm"><input className="mt-1" type="checkbox" checked={selected.includes(v)} onChange={e => onChange(e.target.checked ? [...selected, v] : selected.filter((x: string) => x !== v))} /><span>{l}</span></label>)}</div></Field>;
}
function Section({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"><div><h2 className="font-bold text-slate-900">{title}</h2>{note && <p className="mt-1 text-xs text-slate-500">{note}</p>}</div><div className="grid gap-4 sm:grid-cols-2">{children}</div></section>;
}
function statusLabel(status: string) {
  const labels: Record<string, string> = { created: "Baru dibuat", open: "Menunggu teknisi", pending: "Diproses", matched: "Ada teknisi tertarik", completed: "Selesai", cancelled: "Dibatalkan" };
  return labels[status] ?? status.replaceAll("_", " ");
}

export default function ScopePage() {
  const [tab, setTab] = useState<"buat" | "pantau" | "riwayat">("buat");
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [scopes, setScopes] = useState<ScopeRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);

  const update = (path: string, value: any) => setAnswers(prev => setPath(prev, path, value));
  function changeJobType(value: string) {
    setAnswers(prev => {
      const next: Answers = { ...prev, jenis_pekerjaan: value };
      for (const key of [
        "gaya_pagar", "jarak_besi", "jenis_bukaan", "bagian_rusak",
        "bagian_rusak_lainnya", "jumlah_kerusakan", "posisi_kerusakan",
        "kondisi_fungsi", "jumlah_engsel", "bagian_modifikasi",
        "bagian_modifikasi_lainnya", "hasil_modifikasi",
        "kondisi_pagar_lama", "penanganan_pagar_lama",
        "panjang_meter", "tinggi_meter", "belum_diukur"
      ]) delete next[key];
      next.belum_diukur = false;
      return next;
    });
  }
  const jobType = answers.jenis_pekerjaan;
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/service-scopes", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Riwayat belum dapat dimuat.");
      setScopes(Array.isArray(data.scopes) ? data.scopes : []);
    } catch (e: any) {
      setError(e.message || "Gagal memuat Scope.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const activeScopes = useMemo(() => scopes.filter(s => !["completed", "cancelled", "rejected"].includes(s.status)), [scopes]);
  const historyScopes = useMemo(() => scopes.filter(s => ["completed", "cancelled", "rejected"].includes(s.status)), [scopes]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSaving(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/service-scopes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category_id: "las", service_id: "las-001", answers }),
      });
      const data = await response.json();
      if (!response.ok) {
        const detail = Array.isArray(data.errors) ? data.errors.join(" ") : data.error;
        throw new Error(detail || "Scope belum berhasil dibuat.");
      }
      setRemaining(typeof data.remaining_today === "number" ? data.remaining_today : null);
      setMessage("Scope berhasil dibuat. Simpan halaman ini untuk memantau perkembangannya.");
      setAnswers(initialAnswers);
      await refresh();
      setTab("pantau");
    } catch (e: any) {
      setError(e.message || "Terjadi kesalahan saat membuat Scope.");
    } finally {
      setSaving(false);
    }
  }

  function ScopeList({ items }: { items: ScopeRecord[] }) {
    if (loading) return <p className="text-sm text-slate-500">Memuat Scope...</p>;
    if (!items.length) return <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center"><p className="font-semibold text-slate-800">Belum ada Scope di sini</p><p className="mt-1 text-sm text-slate-500">Scope yang dibuat dari browser ini akan muncul di sini.</p></div>;
    return <div className="space-y-3">{items.map(scope => {
      const a = scope.public_data?.answers ?? {};
      const title = jobs.find(j => j.value === a.jenis_pekerjaan)?.label ?? "Scope jasa pagar";
      return <article key={scope.id} className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-xs text-slate-500">{a.lokasi?.kota_kabupaten || "Lokasi belum tersedia"} · {new Date(scope.created_at).toLocaleString("id-ID")}</p></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{statusLabel(scope.status)}</span></div>
        {scope.public_data?.perlu_survei && <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">Perlu survei/pengukuran langsung.</p>}
        <p className="mt-3 text-xs text-slate-500">Kode Scope: {scope.id}</p>
      </article>;
    })}</div>;
  }

  return <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:py-12">
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-3">
        <a href="/" className="text-sm font-semibold text-slate-600 hover:text-slate-950">← JobsNotif</a>
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Layanan jasa · Tahap awal</p><h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Buat Scope Pekerjaan</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Jelaskan kebutuhan pekerjaan pagar besi secara terstruktur. Informasi awal akan dibagikan kepada penyedia jasa yang relevan tanpa membuka kontak pribadi.</p></div>
      </header>

      <nav className="grid grid-cols-3 rounded-2xl border border-slate-200 bg-white p-1">
        {[["buat", "Buat Scope"], ["pantau", "Pantau"], ["riwayat", "Riwayat"]].map(([id, label]) => <button key={id} type="button" onClick={() => { setTab(id as any); setError(""); setMessage(""); if (id !== "buat") refresh(); }} className={`rounded-xl px-2 py-3 text-xs font-bold sm:text-sm ${tab === id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}>{label}</button>)}
      </nav>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
      {message && <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{message}</div>}

      {tab === "buat" && <form onSubmit={submit} className="space-y-4">
        <Section title="1. Jenis dan urgensi pekerjaan">
          <SelectField label="Apa yang ingin dikerjakan?" value={jobType} onChange={changeJobType} options={jobs.map(x => [x.value, x.label])} required />
          <SelectField label="Kapan pekerjaan ini dibutuhkan?" value={answers.urgensi} onChange={(v: string) => update("urgensi", v)} options={urgency.map(x => [x.value, x.label])} required />
          {answers.urgensi === "darurat" && <div className="sm:col-span-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">Jelaskan kondisi berbahaya dengan rinci. Jangan mendekati struktur yang berisiko roboh atau area dengan bahaya listrik. JobsNotif bukan layanan tanggap darurat.</div>}
        </Section>

        <Section title="2. Lokasi pekerjaan" note="Alamat lengkap hanya disimpan sebagai informasi privat dan tidak ditampilkan pada informasi awal untuk teknisi.">
          <TextField label="Provinsi" value={getPath(answers, "lokasi.provinsi")} onChange={(v: string) => update("lokasi.provinsi", v)} required />
          <TextField label="Kota/Kabupaten" value={getPath(answers, "lokasi.kota_kabupaten")} onChange={(v: string) => update("lokasi.kota_kabupaten", v)} required />
          <TextField label="Kecamatan (opsional)" value={getPath(answers, "lokasi.kecamatan")} onChange={(v: string) => update("lokasi.kecamatan", v)} />
          <div className="sm:col-span-2"><TextField label="Alamat lengkap" value={getPath(answers, "lokasi.alamat_lengkap")} onChange={(v: string) => update("lokasi.alamat_lengkap", v)} required /></div>
        </Section>

        <Section title="3. Informasi kontak" note="Nama dan WhatsApp tidak dibagikan ke teknisi pada tahap awal. Kontak hanya dapat dibuka setelah Anda memilih teknisi dan menyetujui berbagi kontak.">
          <TextField label="Nama lengkap" value={getPath(answers, "kontak.nama_lengkap")} onChange={(v: string) => update("kontak.nama_lengkap", v)} required />
          <TextField label="Nomor WhatsApp" type="tel" placeholder="Contoh: 08xxxxxxxxxx" value={getPath(answers, "kontak.whatsapp")} onChange={(v: string) => update("kontak.whatsapp", v)} required />
        </Section>

        <Section title="4. Kondisi dan keselamatan">
          <SelectField label="Apakah ada kondisi yang berbahaya di sekitar pekerjaan?" value={answers.kondisi_bahaya} onChange={(v: string) => update("kondisi_bahaya", v)} options={danger} required />
          {answers.kondisi_bahaya === "lainnya" && <div className="sm:col-span-2"><Field label="Jelaskan kondisi berbahaya tersebut"><textarea className={inputClass} rows={3} required value={answers.kondisi_bahaya_lainnya ?? ""} onChange={e => update("kondisi_bahaya_lainnya", e.target.value)} /></Field></div>}
        </Section>

        {jobType === "buat_baru" && <Section title="5. Detail pagar baru">
          <SelectField label="Model pagar seperti apa yang diinginkan?" value={answers.gaya_pagar} onChange={(v: string) => update("gaya_pagar", v)} options={[["minimalis","Minimalis"],["sederhana","Sederhana"],["dekoratif","Banyak ornamen atau dekorasi"],["belum_tahu","Belum tahu, ingin konsultasi"]]} required />
          <SelectField label="Bagaimana jarak antarbesi yang diinginkan?" value={answers.jarak_besi} onChange={(v: string) => update("jarak_besi", v)} options={[["rapat","Rapat"],["sedang","Sedang"],["renggang","Renggang"],["belum_tahu","Belum tahu"]]} />
          <SelectField label="Apakah pagar membutuhkan pintu?" value={answers.jenis_bukaan} onChange={(v: string) => update("jenis_bukaan", v)} options={[["tanpa_pintu","Tidak membutuhkan pintu"],["pintu_ayun","Pintu ayun"],["pintu_geser","Pintu geser"],["belum_tahu","Belum tahu"]]} required />
          {answers.gaya_pagar === "dekoratif" && <p className="sm:col-span-2 text-sm text-slate-600">Tuliskan detail ornamen yang diinginkan pada bagian informasi tambahan. Foto referensi belum tersedia di tahap awal.</p>}
        </Section>}

        {jobType === "perbaikan" && <Section title="5. Detail perbaikan">
          <div className="sm:col-span-2"><MultiField label="Bagian mana yang mengalami kerusakan?" value={answers.bagian_rusak} onChange={(v: string[]) => update("bagian_rusak", v)} options={repairParts} /></div>
          {has(answers.bagian_rusak, "lainnya") && <TextField label="Sebutkan bagian yang rusak" value={answers.bagian_rusak_lainnya} onChange={(v: string) => update("bagian_rusak_lainnya", v)} />}
          <SelectField label="Berapa bagian yang rusak?" value={answers.jumlah_kerusakan} onChange={(v: string) => update("jumlah_kerusakan", v)} options={[["satu","Satu bagian"],["dua_tiga","Dua sampai tiga bagian"],["lebih_tiga","Lebih dari tiga bagian"],["belum_tahu","Belum tahu"]]} required />
          <TextField label="Di bagian mana kerusakannya? (opsional)" value={answers.posisi_kerusakan} onChange={(v: string) => update("posisi_kerusakan", v)} />
          <SelectField label="Apakah pagar masih bisa digunakan?" value={answers.kondisi_fungsi} onChange={(v: string) => update("kondisi_fungsi", v)} options={[["masih_normal","Masih bisa digunakan"],["sulit_digunakan","Bisa digunakan tetapi sulit"],["tidak_bisa","Tidak bisa digunakan"],["berbahaya","Tidak aman digunakan"]]} required />
          {has(answers.bagian_rusak, "engsel") && <TextField label="Berapa engsel yang perlu diperbaiki atau diganti?" type="number" value={answers.jumlah_engsel} onChange={(v: string) => update("jumlah_engsel", v === "" ? "" : Number(v))} />}
        </Section>}

        {jobType === "modifikasi" && <Section title="5. Detail modifikasi">
          <div className="sm:col-span-2"><MultiField label="Bagian apa yang ingin diubah atau ditambahkan?" value={answers.bagian_modifikasi} onChange={(v: string[]) => update("bagian_modifikasi", v)} options={modificationParts} /></div>
          {has(answers.bagian_modifikasi, "lainnya") && <div className="sm:col-span-2"><Field label="Jelaskan bagian yang ingin diubah"><textarea className={inputClass} rows={3} required value={answers.bagian_modifikasi_lainnya ?? ""} onChange={e => update("bagian_modifikasi_lainnya", e.target.value)} /></Field></div>}
          <div className="sm:col-span-2"><Field label="Seperti apa hasil yang diharapkan? (opsional)"><textarea className={inputClass} rows={3} value={answers.hasil_modifikasi ?? ""} onChange={e => update("hasil_modifikasi", e.target.value)} /></Field></div>
        </Section>}

        {jobType === "bongkar_ganti" && <Section title="5. Detail bongkar dan ganti">
          <SelectField label="Bagaimana kondisi pagar lama?" value={answers.kondisi_pagar_lama} onChange={(v: string) => update("kondisi_pagar_lama", v)} options={[["masih_utuh","Masih utuh"],["rusak_sebagian","Rusak sebagian"],["keropos_parah","Keropos atau rusak parah"],["rawan_roboh","Rawan roboh"],["belum_tahu","Belum tahu"]]} required />
          <SelectField label="Bagaimana pagar lama akan ditangani?" value={answers.penanganan_pagar_lama} onChange={(v: string) => update("penanganan_pagar_lama", v)} options={[["bongkar_buang","Dibongkar dan dibuang"],["bongkar_tinggal","Dibongkar dan material ditinggalkan"],["sudah_dibongkar","Sudah dibongkar"],["belum_tahu","Belum tahu, perlu dibicarakan"]]} required />
        </Section>}

        {(jobType === "buat_baru" || jobType === "bongkar_ganti") && <Section title="6. Perkiraan ukuran" note="Jika belum mengetahui ukuran, pilih opsi belum diukur. Teknisi dapat membicarakan kebutuhan survei.">
          <TextField label="Perkiraan panjang pagar (meter)" type="number" value={answers.panjang_meter} onChange={(v: string) => update("panjang_meter", v === "" ? "" : Number(v))} />
          <TextField label="Perkiraan tinggi pagar (meter)" type="number" value={answers.tinggi_meter} onChange={(v: string) => update("tinggi_meter", v === "" ? "" : Number(v))} />
          <div className="sm:col-span-2"><label className="flex items-start gap-3 rounded-xl border border-slate-200 p-3 text-sm"><input type="checkbox" className="mt-1" checked={answers.belum_diukur === true} onChange={e => update("belum_diukur", e.target.checked)} /><span>Saya belum mengukur ukuran pagar</span></label></div>
        </Section>}

        <Section title="7. Akses dan kebutuhan pekerjaan">
          <SelectField label="Bagaimana akses menuju lokasi pekerjaan?" value={answers.akses_lokasi} onChange={(v: string) => update("akses_lokasi", v)} options={access} required />
          <SelectField label="Apakah tersedia listrik di area pekerjaan?" value={answers.sumber_listrik} onChange={(v: string) => update("sumber_listrik", v)} options={electricity} required />
          <div className="sm:col-span-2"><MultiField label="Apakah ada hambatan di sekitar area kerja?" value={answers.hambatan_area} onChange={(v: string[]) => update("hambatan_area", v)} options={obstacles} /></div>
          <SelectField label="Siapa yang menyediakan material?" value={answers.penyedia_material} onChange={(v: string) => update("penyedia_material", v)} options={[["pelanggan","Saya menyediakan material"],["teknisi","Teknisi menyediakan material"],["diskusi","Dibicarakan setelah survei"]]} required />
          <SelectField label="Material apa yang diinginkan? (opsional)" value={answers.material_diinginkan} onChange={(v: string) => update("material_diinginkan", v)} options={materials} />
          <div className="sm:col-span-2"><Field label="Informasi tambahan (opsional)"><textarea className={inputClass} rows={3} value={answers.catatan_pelanggan ?? ""} onChange={e => update("catatan_pelanggan", e.target.value)} /></Field></div>
        </Section>

        <Section title="8. Jadwal yang diharapkan">
          <TextField label="Tanggal mulai yang diharapkan" type="date" value={getPath(answers, "jadwal.tanggal_mulai")} onChange={(v: string) => update("jadwal.tanggal_mulai", v)} required />
          <TextField label="Tanggal selesai (opsional)" type="date" value={getPath(answers, "jadwal.tanggal_selesai")} onChange={(v: string) => update("jadwal.tanggal_selesai", v)} />
          <SelectField label="Waktu yang tersedia" value={getPath(answers, "jadwal.waktu")} onChange={(v: string) => update("jadwal.waktu", v)} options={times} required />
          <SelectField label="Fleksibilitas jadwal" value={getPath(answers, "jadwal.fleksibilitas")} onChange={(v: string) => update("jadwal.fleksibilitas", v)} options={flexibility} required />
        </Section>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600">
          <p className="font-bold text-slate-900">Sebelum mengirim</p>
          <p>Scope adalah penyampaian kebutuhan kepada penyedia jasa, bukan pemesanan atau kontrak. Teknisi dapat menolak. Penerimaan undangan hanya berarti tertarik berdiskusi, bukan kesepakatan harga, jadwal, atau pekerjaan. Kontak pribadi tidak dibagikan pada tahap awal.</p>
        </div>
        <button disabled={saving} className="w-full rounded-xl bg-slate-900 px-5 py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60">{saving ? "Menyimpan Scope..." : "Buat Scope"}</button>
        <p className="text-center text-xs text-slate-500">Maksimal 2 Scope per Browser ID setiap hari. Sisa kuota setelah pengajuan akan ditampilkan.</p>
      </form>}

      {tab === "pantau" && <div className="space-y-4"><div><h2 className="text-xl font-bold">Pantau Scope</h2><p className="mt-1 text-sm text-slate-600">Scope yang masih berjalan dari browser ini.</p></div><ScopeList items={activeScopes} /></div>}
      {tab === "riwayat" && <div className="space-y-4"><div><h2 className="text-xl font-bold">Riwayat Scope</h2><p className="mt-1 text-sm text-slate-600">Scope yang sudah selesai atau dibatalkan.</p></div><ScopeList items={historyScopes} /></div>}
      {remaining !== null && <p className="text-center text-xs text-slate-500">Sisa kuota hari ini: {remaining} Scope.</p>}
      <footer className="border-t border-slate-200 pt-5 text-center text-xs leading-5 text-slate-500">JobsNotif · Layanan Scope masih tahap awal. Ketersediaan teknisi dan hasil pekerjaan tidak dijamin.</footer>
    </div>
  </main>;
}
