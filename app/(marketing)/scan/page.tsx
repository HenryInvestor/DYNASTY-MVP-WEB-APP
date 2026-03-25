"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { LandingShell } from "@/components/landing/LandingShell";
import type { Gender, ScanInput } from "@/intelligence/types";

type CountryOption = {
  code: string;
  label: string;
};

type RegionOption = {
  code: string;
  label: string;
};

const COUNTRIES: CountryOption[] = [
  { code: "VN", label: "Việt Nam" },
  { code: "US", label: "Hoa Kỳ" },
  { code: "CA", label: "Canada" },
  { code: "AU", label: "Úc" },
  { code: "GB", label: "Vương quốc Anh" },
  { code: "FR", label: "Pháp" },
  { code: "DE", label: "Đức" },
  { code: "JP", label: "Nhật Bản" },
  { code: "KR", label: "Hàn Quốc" },
  { code: "SG", label: "Singapore" },
  { code: "TH", label: "Thái Lan" },
  { code: "MY", label: "Malaysia" },
  { code: "ID", label: "Indonesia" },
  { code: "PH", label: "Philippines" },
  { code: "CN", label: "Trung Quốc" },
  { code: "IN", label: "Ấn Độ" },
  { code: "AE", label: "UAE" },
  { code: "SA", label: "Saudi Arabia" },
  { code: "RU", label: "Nga" },
  { code: "BR", label: "Brazil" },
  { code: "MX", label: "Mexico" },
  { code: "ZA", label: "Nam Phi" },
  { code: "CH", label: "Thụy Sĩ" },
  { code: "NL", label: "Hà Lan" },
  { code: "SE", label: "Thụy Điển" },
  { code: "NO", label: "Na Uy" },
  { code: "DK", label: "Đan Mạch" },
  { code: "ES", label: "Tây Ban Nha" },
  { code: "IT", label: "Ý" },
  { code: "NZ", label: "New Zealand" }
];

const REGIONS_BY_COUNTRY: Record<string, RegionOption[]> = {
  US: [
    { code: "US-ET", label: "Miền Đông (ET)" },
    { code: "US-CT", label: "Miền Trung (CT)" },
    { code: "US-MT", label: "Miền Núi (MT)" },
    { code: "US-PT", label: "Miền Tây (PT)" },
    { code: "US-AK", label: "Alaska (AKT)" },
    { code: "US-HI", label: "Hawaii (HST)" }
  ],
  CA: [
    { code: "CA-ATL", label: "Atlantic" },
    { code: "CA-ET", label: "Eastern" },
    { code: "CA-CT", label: "Central" },
    { code: "CA-MT", label: "Mountain" },
    { code: "CA-PT", label: "Pacific" },
    { code: "CA-NF", label: "Newfoundland" }
  ],
  AU: [
    { code: "AU-WA", label: "Western Australia (AWST)" },
    { code: "AU-NTSA", label: "Northern Territory/South Australia (ACST)" },
    { code: "AU-QLDNSWVICTAS", label: "Queensland/NSW/VIC/TAS (AEST/AEDT)" }
  ],
  BR: [
    { code: "BR-WEST", label: "Tây Brazil (AMT/ACT)" },
    { code: "BR-BRT", label: "Brasilia Time (BRT)" },
    { code: "BR-FN", label: "Fernando de Noronha (FNT)" }
  ],
  RU: [
    { code: "RU-WEST", label: "Tây Nga (MSK)" },
    { code: "RU-URAL", label: "Ural (YEKT)" },
    { code: "RU-SIB", label: "Siberia (OMST/KRAS/IRKT)" },
    { code: "RU-FAR", label: "Viễn Đông (YAKT/VLAT/MAGT)" }
  ],
  ID: [
    { code: "ID-WIB", label: "WIB (UTC+7)" },
    { code: "ID-WITA", label: "WITA (UTC+8)" },
    { code: "ID-WIT", label: "WIT (UTC+9)" }
  ],
  MX: [
    { code: "MX-CENTRAL", label: "Central" },
    { code: "MX-MOUNTAIN", label: "Mountain" },
    { code: "MX-PACIFIC", label: "Pacific" },
    { code: "MX-NORTHWEST", label: "Northwest" }
  ],
  NZ: [
    { code: "NZ-NZST", label: "New Zealand (NZST/NZDT)" },
    { code: "NZ-CHATHAM", label: "Chatham Islands (CHAST/CHADT)" }
  ]
};

const HOURS_24 = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, "0")
);
const MINUTES_60 = Array.from({ length: 60 }, (_, i) =>
  i.toString().padStart(2, "0")
);

const schema = z.object({
  fullName: z.string().min(1, "Vui lòng nhập họ và tên"),
  birthDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Nhập ngày sinh theo định dạng YYYY-MM-DD"),
  birthTime: z.string().min(1, "Vui lòng nhập giờ sinh"),
  gender: z.enum(["male", "female"]),
  birthCountry: z.string().min(1, "Vui lòng chọn quốc gia"),
  birthRegion: z.string().optional()
});

type FormValues = z.infer<typeof schema>;

export default function ScanInputPage() {
  const router = useRouter();
  const datePickerRef = React.useRef<HTMLInputElement | null>(null);
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: "",
      birthDate: "",
      birthTime: "",
      gender: "male",
      birthCountry: "VN",
      birthRegion: ""
    }
  });

  const selectedCountry = form.watch("birthCountry");
  const birthDateValue = form.watch("birthDate");
  const birthTimeValue = form.watch("birthTime");
  const countryRegions = REGIONS_BY_COUNTRY[selectedCountry] ?? [];
  const needsRegion = countryRegions.length > 0;

  const birthDateDisplay = birthDateValue
    ? birthDateValue.replace(/-/g, "/")
    : "";
  const [selectedHour, selectedMinute] = birthTimeValue
    ? birthTimeValue.split(":")
    : ["", ""];

  const onSubmit = async (values: FormValues) => {
    // MVP: điều hướng sang màn phân tích (skeleton).
    // Sau này bạn sẽ call API `/api/openai/scan` và lưu free report.
    const countryLabel =
      COUNTRIES.find((item) => item.code === values.birthCountry)?.label ??
      values.birthCountry;
    const regionLabel =
      countryRegions.find((item) => item.code === values.birthRegion)?.label ??
      "";
    const birthLocation = needsRegion && regionLabel
      ? `${countryLabel}, ${regionLabel}`
      : countryLabel;

    const payload: ScanInput = {
      fullName: values.fullName.trim(),
      birthDate: values.birthDate,
      birthTime: values.birthTime,
      gender: values.gender as Gender,
      birthLocation
    };

    // Lưu tạm để màn processing đọc (dạng query cho skeleton).
    const encoded = encodeURIComponent(JSON.stringify(payload));
    router.push(`/processing?input=${encoded}`);
  };

  return (
    <LandingShell>
      <div className="flex flex-col gap-4">
        <section className="mt-2">
          <h1 className="text-[22px] font-semibold leading-snug text-slate-900">
            Nhập thông tin của bạn
          </h1>
          <p className="mt-2 text-[14px] text-slate-600">
            Hệ thống sẽ phân tích cấu trúc quyết định dựa trên thông tin đầu vào.
          </p>
        </section>

        <Card className="border-slate-200">
          <CardHeader>
            <h2 className="text-[16px] font-semibold text-slate-900">
              Nhập dữ liệu cơ bản
            </h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-col gap-2">
                <Label htmlFor="fullName">Họ và tên</Label>
                <Input
                  id="fullName"
                  type="text"
                  placeholder="Ví dụ: Nguyễn Văn A"
                  {...form.register("fullName")}
                />
                {form.formState.errors.fullName ? (
                  <p className="text-[13px] text-red-600">
                    {form.formState.errors.fullName.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="birthDate">Ngày sinh (năm-tháng-ngày)</Label>
                <div className="flex gap-2">
                  <Input
                    id="birthDate"
                    type="text"
                    readOnly
                    value={birthDateDisplay}
                    placeholder="YYYY/MM/DD"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 shrink-0 rounded-xl"
                    onClick={() => {
                      if (datePickerRef.current) {
                        if (typeof datePickerRef.current.showPicker === "function") {
                          datePickerRef.current.showPicker();
                        } else {
                          datePickerRef.current.click();
                        }
                      }
                    }}
                  >
                    Chọn lịch
                  </Button>
                </div>
                <input
                  ref={datePickerRef}
                  type="date"
                  className="sr-only"
                  value={birthDateValue}
                  onChange={(e) => form.setValue("birthDate", e.target.value, { shouldValidate: true })}
                />
                <p className="text-[12px] text-slate-500">Hiển thị: YYYY/MM/DD</p>
                {form.formState.errors.birthDate ? (
                  <p className="text-[13px] text-red-600">
                    {form.formState.errors.birthDate.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="birthTime">Giờ sinh</Label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="birthHour"
                    className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    value={selectedHour}
                    onChange={(e) => {
                      const hour = e.target.value;
                      const minute = selectedMinute || "00";
                      form.setValue(
                        "birthTime",
                        hour ? `${hour}:${minute}` : "",
                        { shouldValidate: true }
                      );
                    }}
                  >
                    <option value="">Giờ (00-23)</option>
                    {HOURS_24.map((hour) => (
                      <option key={hour} value={hour}>
                        {hour}
                      </option>
                    ))}
                  </select>
                  <select
                    id="birthMinute"
                    className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    value={selectedMinute}
                    onChange={(e) => {
                      const minute = e.target.value;
                      const hour = selectedHour || "00";
                      form.setValue(
                        "birthTime",
                        minute ? `${hour}:${minute}` : "",
                        { shouldValidate: true }
                      );
                    }}
                  >
                    <option value="">Phút (00-59)</option>
                    {MINUTES_60.map((minute) => (
                      <option key={minute} value={minute}>
                        {minute}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="text-[12px] text-slate-500">Hiển thị 24h: HH:mm</p>
                {form.formState.errors.birthTime ? (
                  <p className="text-[13px] text-red-600">
                    {form.formState.errors.birthTime.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="gender">Giới tính</Label>
                <select
                  id="gender"
                  className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  {...form.register("gender")}
                >
                  <option value="male">Nam</option>
                  <option value="female">Nữ</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="birthCountry">Quốc gia nơi sinh</Label>
                <select
                  id="birthCountry"
                  className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  {...form.register("birthCountry")}
                  onChange={(e) => {
                    form.setValue("birthCountry", e.target.value);
                    form.setValue("birthRegion", "");
                  }}
                >
                  {COUNTRIES.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.label}
                    </option>
                  ))}
                </select>
                {form.formState.errors.birthCountry ? (
                  <p className="text-[13px] text-red-600">
                    {form.formState.errors.birthCountry.message}
                  </p>
                ) : null}
              </div>

              {needsRegion ? (
                <div className="flex flex-col gap-2">
                  <Label htmlFor="birthRegion">Tiểu bang/Tỉnh</Label>
                  <select
                    id="birthRegion"
                    className="flex h-11 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                    {...form.register("birthRegion")}
                  >
                    <option value="">Chọn tiểu bang/tỉnh</option>
                    {countryRegions.map((region) => (
                      <option key={region.code} value={region.code}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                </div>
              ) : null}

              <Button
                type="submit"
                className="h-12 rounded-xl bg-slate-900 text-white hover:bg-slate-800"
              >
                Phân tích ngay
              </Button>

              <p className="text-[13px] text-slate-500">
                Miễn phí • Kết quả trong 10 giây
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </LandingShell>
  );
}

