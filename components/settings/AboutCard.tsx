import { BadgeCheck, MessageCircle, Phone } from "lucide-react";
import { APP_INFO } from "@/lib/appInfo";

export function AboutCard() {
    const { owner } = APP_INFO;

    return (
        <div
            className="mt-6 rounded-2xl border p-6 shadow-sm"
            style={{
                background: "var(--surface)",
                borderColor: "var(--border)"
            }}
        >
            <div className="mb-5 flex items-center gap-3">
                <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                        background: "var(--success-soft)",
                        color: "var(--success)"
                    }}
                >
                    <BadgeCheck size={19} />
                </span>
                <div>
                    <h2
                        className="text-lg font-black"
                        style={{ color: "var(--text-primary)" }}
                    >
                        حول النظام
                    </h2>
                    <p
                        className="mt-0.5 text-sm leading-6"
                        style={{ color: "var(--text-secondary)" }}
                    >
                        {APP_INFO.name} — تطوير وملكية {owner.nameAr} (
                        {owner.nameEn})
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                <a
                    href={owner.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                >
                    <MessageCircle size={17} />
                    واتساب
                </a>
                <a href={`tel:${owner.phone}`} className="btn-secondary">
                    <Phone size={17} />
                    <span dir="ltr">{owner.phone}</span>
                </a>
            </div>

            <p
                className="mt-5 text-xs leading-6"
                style={{ color: "var(--text-muted)" }}
            >
                {APP_INFO.copyright} الاستخدام مرخّص لمحل واحد فقط، ويُمنع
                النسخ أو البيع أو إعادة التوزيع دون إذن خطي من المالك.
            </p>
        </div>
    );
}
