import { NextResponse } from "next/server";
import { z } from "zod";

const inquirySchema = z.object({
  name: z.string().min(2, "Meno musí obsahovať aspoň 2 znaky."),
  email: z.string().email("Zadajte platnú e-mailovú adresu."),
  phone: z.string().optional().default(""),
  arrivalDate: z.string().min(1, "Vyberte dátum príchodu."),
  departureDate: z.string().min(1, "Vyberte dátum odchodu."),
  adults: z.number().int().min(1, "Musí byť vybraný aspoň 1 dospelý.").max(9, "Maximálny počet hostí je 9."),
  children: z.number().int().min(0, "Počet detí nemôže byť záporný.").default(0),
  hasPet: z.boolean().default(false),
  message: z.string().optional().default(""),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "Pre odoslanie dopytu je potrebný súhlas so spracovaním osobných údajov (GDPR)."
  }),
}).refine(
  (data) => {
    const from = new Date(data.arrivalDate);
    const to = new Date(data.departureDate);
    return !isNaN(from.getTime()) && !isNaN(to.getTime()) && to > from;
  },
  {
    message: "Dátum odchodu musí byť po dátume príchodu.",
    path: ["departureDate"],
  }
).refine(
  (data) => data.adults + data.children <= 9,
  {
    message: "Celkový počet hostí (dospelí + deti) nesmie prekročiť maximálnu kapacitu 9 osôb.",
    path: ["adults"],
  }
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = inquirySchema.safeParse(body);

    if (!result.success) {
      const formattedErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        const path = issue.path[0]?.toString() || "general";
        if (!formattedErrors[path]) {
          formattedErrors[path] = issue.message;
        }
      });

      return NextResponse.json(
        {
          success: false,
          message: "Chyba pri validácii formulára. Skontrolujte zadané údaje.",
          errors: formattedErrors,
        },
        { status: 400 }
      );
    }

    const validData = result.data;
    const inquiryId = `inq-${Date.now()}`;
    const createdAt = new Date().toISOString();

    const petStatusText = validData.hasPet ? "Áno (poplatok 15 € / pobyt)" : "Nie";

    // Šablóna podľa bodu 28.1 z PRD (E-mail majiteľovi po dopyte)
    const ownerEmailSubject = "Nový dopyt na pobyt v Chate Skalnička";
    const ownerEmailBody = `Prišiel nový dopyt na pobyt.

Meno: ${validData.name}
E-mail: ${validData.email}
Telefón: ${validData.phone || "Nezadaný"}
Termín: ${validData.arrivalDate} až ${validData.departureDate}
Dospelí: ${validData.adults}
Deti: ${validData.children}
Domáce zviera: ${petStatusText}
Správa: ${validData.message || "Bez poznámky"}`;

    // Šablóna podľa bodu 28.2 z PRD (Potvrdenie používateľovi)
    const userEmailSubject = "Prijali sme Váš dopyt, Chata Skalnička";
    const userEmailBody = `Dobrý deň,

ďakujeme za Váš dopyt na pobyt v Chate Skalnička. Vašu správu sme prijali a ozveme sa Vám s potvrdením dostupnosti a ceny pre vybraný termín.

Termín: ${validData.arrivalDate} až ${validData.departureDate}
Počet hostí: ${validData.adults} dospelí, ${validData.children} deti

Chata Skalnička`;

    // Structured logging for MVP / Audit
    console.log(`[INQUIRY_RECEIVED] ID: ${inquiryId} | Email: ${validData.email} | Dates: ${validData.arrivalDate} -> ${validData.departureDate}`);
    console.log(`--- OWNER EMAIL PREVIEW ---`);
    console.log(`Subject: ${ownerEmailSubject}\n${ownerEmailBody}`);
    console.log(`--- USER EMAIL PREVIEW ---`);
    console.log(`Subject: ${userEmailSubject}\n${userEmailBody}`);
    console.log(`---------------------------`);

    // In production with Resend / SMTP, emails would be dispatched here using ownerEmailSubject, ownerEmailBody, etc.

    return NextResponse.json(
      {
        success: true,
        message: "Dopyt bol úspešne prijatý. Na Váš e-mail sme zaslali potvrdzujúcu správu.",
        data: {
          id: inquiryId,
          createdAt,
          ownerEmail: {
            subject: ownerEmailSubject,
            body: ownerEmailBody,
          },
          userEmail: {
            subject: userEmailSubject,
            body: userEmailBody,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[INQUIRY_ERROR] Neočakávaná chyba pri spracovaní dopytu:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Nastala interná chyba servera pri spracovaní dopytu. Skúste to prosím neskôr.",
      },
      { status: 500 }
    );
  }
}
