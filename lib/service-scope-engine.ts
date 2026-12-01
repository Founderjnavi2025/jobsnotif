import { readFileSync } from "node:fs";
import { join } from "node:path";

type Dict = Record<string, any>;

const DATASET_PATH = join(
  process.cwd(),
  "data/service_knowledge.json."
);

function loadDataset(): Dict {
  return JSON.parse(readFileSync(DATASET_PATH, "utf8"));
}

function getValue(data: Dict, path: string): any {
  return path.split(".").reduce(
    (value, key) => value == null ? undefined : value[key],
    data
  );
}

function isEmpty(value: any): boolean {
  return value === undefined ||
    value === null ||
    value === "" ||
    (Array.isArray(value) && value.length === 0);
}

function evaluateCondition(condition: Dict, answers: Dict): boolean {
  if (!condition || typeof condition !== "object") return true;

  if (Array.isArray(condition.all)) {
    return condition.all.every((item: Dict) =>
      evaluateCondition(item, answers)
    );
  }

  if (Array.isArray(condition.any)) {
    return condition.any.some((item: Dict) =>
      evaluateCondition(item, answers)
    );
  }

  const actual = getValue(answers, condition.field);
  const expected = condition.value;

  switch (condition.operator) {
    case "equals": return actual === expected;
    case "not_equals": return actual !== expected;
    case "in": return Array.isArray(expected) &&
      (Array.isArray(actual)
        ? actual.some((v) => expected.includes(v))
        : expected.includes(actual));
    case "not_in": return Array.isArray(expected) &&
      !expected.includes(actual);
    case "is_empty": return isEmpty(actual);
    case "is_not_empty": return !isEmpty(actual);
    case "is_true": return actual === true;
    case "is_false": return actual === false;
    default: return false;
  }
}

function collectFields(
  questions: Dict[],
  prefix = ""
): Dict[] {
  const result: Dict[] = [];

  for (const question of questions ?? []) {
    const path = prefix
      ? `${prefix}.${question.id}`
      : question.id;

    if (question.type === "object") {
      for (const field of question.fields ?? []) {
        result.push({
          ...field,
          path: `${path}.${field.id}`,
        });
      }
    } else {
      result.push({ ...question, path });
    }
  }

  return result;
}

function validateField(
  field: Dict,
  value: any,
  path: string
): string | null {
  if (field.type === "image_upload") {
    if (isEmpty(value) && !field.required) return null;
    return field.required
      ? `${path} wajib menyertakan foto, tetapi unggah foto belum tersedia karena pemrosesan metadata belum aktif.`
      : "Unggah foto belum tersedia karena pemrosesan metadata foto belum diaktifkan.";
  }

  if (isEmpty(value)) {
    return field.required ? `${path} wajib diisi.` : null;
  }

  if (field.type === "single_select") {
    const options = (field.options ?? []).map(
      (option: Dict) => option.value
    );

    return options.includes(value)
      ? null
      : `${path} memiliki pilihan yang tidak valid.`;
  }

  if (field.type === "multi_select") {
    if (!Array.isArray(value)) {
      return `${path} harus berupa daftar pilihan.`;
    }

    const options = (field.options ?? []).map(
      (option: Dict) => option.value
    );

    return value.every(
      (item) => typeof item === "string" && options.includes(item)
    ) ? null : `${path} memiliki pilihan yang tidak valid.`;
  }

  if (field.type === "number") {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      return `${path} harus berupa angka.`;
    }

    if (field.min !== undefined && value < field.min) {
      return `${path} minimal ${field.min}.`;
    }

    if (field.max !== undefined && value > field.max) {
      return `${path} maksimal ${field.max}.`;
    }
  }

  if (field.type === "boolean" && typeof value !== "boolean") {
    return `${path} harus berupa pilihan ya/tidak.`;
  }

  if (
    ["text", "textarea", "phone", "date"].includes(field.type) &&
    typeof value !== "string"
  ) {
    return `${path} harus berupa teks yang valid.`;
  }

  if (typeof value === "string" && value.length > 5000) {
    return `${path} terlalu panjang.`;
  }

  if (field.type === "date" && value) {
    const date = new Date(`${value}T00:00:00`);
    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      return `${path} memiliki format tanggal tidak valid.`;
    }
  }

  return null;
}

function validateMeasurementRules(
  service: Dict,
  answers: Dict
): string[] {
  const errors: string[] = [];
  const measurement = service.shared_measurements;

  if (
    !measurement ||
    !evaluateCondition(measurement.show_if, answers)
  ) {
    return errors;
  }

  const fields = answers;
  const rules = measurement.validation?.rules ?? [];

  for (const rule of rules) {
    if (!evaluateCondition(rule.when, fields)) continue;

    if (rule.result === "invalid") {
      errors.push("Ukuran belum lengkap. Isi panjang dan tinggi, atau pilih belum diukur.");
    }

    if (rule.result === "needs_clarification") {
      errors.push("Ukuran sudah diisi tetapi pilihan belum diukur juga aktif. Periksa kembali.");
    }
  }

  return errors;
}

function splitPrivacy(
  value: Dict,
  restrictedPaths: Set<string>,
  path = ""
): { publicData: Dict; privateData: Dict } {
  const publicData: Dict = {};
  const privateData: Dict = {};

  const restricted = new Set([
    "nama_lengkap",
    "whatsapp",
    "nomor_whatsapp",
    "nomor_telepon",
    "email",
    "alamat_lengkap",
    "koordinat_presisi",
  ]);

  for (const [key, child] of Object.entries(value)) {
    const currentPath = path ? `${path}.${key}` : key;

    if (
      restricted.has(key.toLowerCase()) ||
      restrictedPaths.has(currentPath)
    ) {
      privateData[currentPath] = child;
      continue;
    }

    if (
      child &&
      typeof child === "object" &&
      !Array.isArray(child)
    ) {
      const nested = splitPrivacy(child as Dict, restrictedPaths, currentPath);
      if (Object.keys(nested.publicData).length) {
        publicData[key] = nested.publicData;
      }
      Object.assign(privateData, nested.privateData);
      continue;
    }

    publicData[key] = child;
  }

  return { publicData, privateData };
}

export function validateServiceScope(
  categoryId: string,
  serviceId: string,
  answers: Dict
) {
  const dataset = loadDataset();
  const category = dataset.categories.find(
    (item: Dict) => item.id === categoryId
  );

  const service = category?.services?.find(
    (item: Dict) => item.id === serviceId
  );

  if (!category || !service) {
    return {
      valid: false,
      errors: ["Kategori atau layanan tidak ditemukan dalam dataset."],
    };
  }

  const fields: Dict[] = [];

  fields.push(...collectFields(service.base_questions));

  for (const group of service.conditional_questions ?? []) {
    if (evaluateCondition(group.show_if, answers)) {
      fields.push(...collectFields(group.questions));
    }
  }

  fields.push(...collectFields(service.logistics_questions));

  if (
    service.shared_measurements &&
    evaluateCondition(service.shared_measurements.show_if, answers)
  ) {
    fields.push(...collectFields(service.shared_measurements.fields));
  }

  const allowedPaths = new Set(fields.map((field) => field.path));
  const errors: string[] = [];

  function checkUnknownFields(value: Dict, prefix = "") {
    for (const [key, child] of Object.entries(value)) {
      const path = prefix ? `${prefix}.${key}` : key;

      if (
        child &&
        typeof child === "object" &&
        !Array.isArray(child)
      ) {
        checkUnknownFields(child as Dict, path);
      } else if (!allowedPaths.has(path)) {
        errors.push(`Field tidak dikenal: ${path}.`);
      }
    }
  }

  checkUnknownFields(answers);

  for (const field of fields) {
    if (
      field.show_if &&
      !evaluateCondition(field.show_if, answers)
    ) {
      continue;
    }

    const requiredByCondition =
      field.required_if &&
      evaluateCondition(field.required_if, answers);

    const effectiveField = {
      ...field,
      required: field.required === true || requiredByCondition === true,
    };

    const value = getValue(answers, field.path);
    const error = validateField(effectiveField, value, field.path);

    if (error) errors.push(error);
  }

  for (const requiredPath of service.validation?.required_base_fields ?? []) {
    if (isEmpty(getValue(answers, requiredPath))) {
      const alreadyReported = errors.some((error) =>
        error.startsWith(`${requiredPath} `)
      );

      if (!alreadyReported) {
        errors.push(`${requiredPath} wajib diisi.`);
      }
    }
  }

  for (const rule of service.validation?.emergency_rules ?? []) {
    if (!evaluateCondition(rule.when, answers)) continue;

    for (const requiredPath of rule.require ?? []) {
      if (isEmpty(getValue(answers, requiredPath))) {
        const message = requiredPath.startsWith("foto")
          ? `${requiredPath} wajib untuk kondisi darurat, tetapi fitur unggah foto belum tersedia.`
          : `${requiredPath} wajib diisi untuk kondisi darurat.`;

        if (!errors.includes(message)) errors.push(message);
      }
    }
  }

  errors.push(...validateMeasurementRules(service, answers));

  const start = getValue(answers, "jadwal.tanggal_mulai");
  const end = getValue(answers, "jadwal.tanggal_selesai");

  if (start && end && end < start) {
    errors.push("Tanggal selesai tidak boleh sebelum tanggal mulai.");
  }

  if (errors.length) {
    return { valid: false, errors };
  }

  const restrictedPaths = new Set(
    fields
      .filter((field) => field.visibility === "restricted_until_consent")
      .map((field) => field.path)
  );

  const separated = splitPrivacy(answers, restrictedPaths);

  return {
    valid: true,
    errors: [],
    publicData: separated.publicData,
    privateData: separated.privateData,
    surveyRequired:
      (service.survey_rules ?? []).some(
        (rule: Dict) =>
          evaluateCondition(rule.when, answers) &&
          rule.set?.perlu_survei === true
      ),
  };
}
