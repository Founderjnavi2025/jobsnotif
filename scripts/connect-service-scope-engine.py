from pathlib import Path
from datetime import datetime
import shutil
import sys

p = Path("app/api/service-scopes/route.ts")
src = p.read_text()
original = src

def once(old, new, label):
    global src
    count = src.count(old)
    if count != 1:
        sys.exit(f"ABORT: {label}, ditemukan {count} kali")
    src = src.replace(old, new, 1)

# Tambahkan import engine
once(
    'import { supabaseAdmin } from "@/lib/supabase-admin";',
    'import { supabaseAdmin } from "@/lib/supabase-admin";\n'
    'import { validateServiceScope } from "@/lib/service-scope-engine";',
    "import Supabase"
)

# Hapus PRIVATE_KEYS
start = src.find("const PRIVATE_KEYS = new Set([")
end_marker = "]);"
end = src.find(end_marker, start)

if start < 0 or end < 0:
    sys.exit("ABORT: blok PRIVATE_KEYS tidak ditemukan")

src = src[:start] + src[end + len(end_marker):]

# Hapus fungsi splitPrivateData berdasarkan batas fungsi
start = src.find("function splitPrivateData(")
end = src.find("function isObject(", start)

if start < 0 or end < 0:
    sys.exit("ABORT: batas fungsi splitPrivateData tidak ditemukan")

src = src[:start] + src[end:]

# Ganti pemisahan data dengan validasi engine
old = '''    const { publicData, privateData } = splitPrivateData({
      category_id: categoryId,
      service_id: serviceId,
      answers: body.answers,
    });'''

new = '''    const validation = validateServiceScope(
      categoryId,
      serviceId,
      body.answers
    );

    if (!validation.valid) {
      return attachBrowserCookie(
        NextResponse.json(
          {
            error: "Data scope belum memenuhi aturan layanan.",
            code: "SCOPE_VALIDATION_FAILED",
            errors: validation.errors,
          },
          { status: 422 }
        ),
        browserId
      );
    }

    const publicData = {
      category_id: categoryId,
      service_id: serviceId,
      answers: validation.publicData,
      perlu_survei: validation.surveyRequired,
    };

    const privateData = validation.privateData;'''

once(old, new, "blok pemisahan data POST")

if src == original:
    sys.exit("ABORT: tidak ada perubahan")

backup = p.with_name(
    p.name + ".bak-" + datetime.now().strftime("%Y%m%d-%H%M%S")
)
shutil.copy2(p, backup)
p.write_text(src)

print("API ENGINE BERHASIL DISAMBUNGKAN")
print("Backup:", backup)
