"use client"

import React, { useState } from "react";
import { z } from "zod";
import { 
  Calendar, 
  Users, 
  Mail, 
  Phone, 
  User, 
  Dog, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ArrowRight,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const inquiryFormSchema = z.object({
  name: z.string().min(2, "Zadajte prosím vaše celé meno (aspoň 2 znaky)."),
  email: z.string().email("Zadajte platnú e-mailovú adresu v správnom formáte."),
  phone: z.string().optional().default(""),
  arrivalDate: z.string().min(1, "Zvoľte dátum príchodu (Check-in)."),
  departureDate: z.string().min(1, "Zvoľte dátum odchodu (Check-out)."),
  adults: z.number().int().min(1, "Musí byť zvolený aspoň 1 dospelý.").max(9, "Kapacita chaty je maximálne 9 osôb."),
  children: z.number().int().min(0, "Počet detí nemôže byť záporný.").default(0),
  hasPet: z.boolean().default(false),
  message: z.string().optional().default(""),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: "Pre odoslanie dopytu musíte súhlasiť so spracovaním osobných údajov."
  }),
}).refine(
  (data) => {
    const from = new Date(data.arrivalDate);
    const to = new Date(data.departureDate);
    return !isNaN(from.getTime()) && !isNaN(to.getTime()) && to > from;
  },
  {
    message: "Dátum odchodu musí byť najneskôr deň po dátume príchodu.",
    path: ["departureDate"],
  }
).refine(
  (data) => data.adults + data.children <= 9,
  {
    message: "Celkový počet hostí (dospelí + deti) nesmie prekročiť maximálnu kapacitu 9 osôb.",
    path: ["adults"],
  }
);

export type InquiryFormProps = {
  initialArrivalDate?: string;
  initialDepartureDate?: string;
  initialAdults?: number;
  initialChildren?: number;
  onSuccess?: () => void;
  className?: string;
};

export const InquiryForm: React.FC<InquiryFormProps> = ({
  initialArrivalDate = "",
  initialDepartureDate = "",
  initialAdults = 2,
  initialChildren = 0,
  onSuccess,
  className = "",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    arrivalDate: initialArrivalDate,
    departureDate: initialDepartureDate,
    adults: initialAdults,
    children: initialChildren,
    hasPet: false,
    message: "",
    gdprConsent: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<typeof formData | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else if (name === "adults" || name === "children") {
      setFormData((prev) => ({ ...prev, [name]: parseInt(value, 10) || 0 }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear field-specific error on edit
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setSubmitError(null);

    // Client-side Zod validation
    const parsed = inquiryFormSchema.safeParse(formData);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        const path = issue.path[0]?.toString() || "general";
        if (!fieldErrors[path]) {
          fieldErrors[path] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const resJson = await response.json();

      if (!response.ok || !resJson.success) {
        if (resJson.errors) {
          setErrors(resJson.errors);
        }
        throw new Error(resJson.message || "Nepodarilo sa odoslať dopyt na pobyt.");
      }

      setSubmittedData(formData);
      setIsSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setSubmitError(err.message || "Nepodarilo sa spojiť so serverom. Skúste to prosím neskôr.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      arrivalDate: "",
      departureDate: "",
      adults: 2,
      children: 0,
      hasPet: false,
      message: "",
      gdprConsent: false,
    });
    setErrors({});
    setSubmitError(null);
    setIsSubmitted(false);
    setSubmittedData(null);
  };

  if (isSubmitted && submittedData) {
    return (
      <div className={`p-8 sm:p-10 rounded-3xl bg-card border border-amber-500/30 shadow-xl max-w-2xl mx-auto text-center ${className}`}>
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <Badge variant="outline" className="px-3 py-1 mb-3 text-xs uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30 font-bold">
          Dopyt úspešne odoslaný
        </Badge>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4">
          Ďakujeme za Váš dopyt na pobyt
        </h3>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto">
          Vašu správu sme prijali a ozveme sa Vám s potvrdením dostupnosti a ceny pre vybraný termín v čo najkratšom čase.
        </p>

        <div className="bg-muted/40 rounded-2xl p-6 text-left border border-border mb-8 space-y-3 text-sm">
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="text-muted-foreground font-medium">Požadovaný termín:</span>
            <span className="font-bold text-foreground">{submittedData.arrivalDate} – {submittedData.departureDate}</span>
          </div>
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="text-muted-foreground font-medium">Počet hostí:</span>
            <span className="font-bold text-foreground">{submittedData.adults} dospelí, {submittedData.children} deti</span>
          </div>
          <div className="flex justify-between border-b border-border/50 pb-2">
            <span className="text-muted-foreground font-medium">Domáce zviera:</span>
            <span className="font-bold text-foreground">{submittedData.hasPet ? "Áno (15 € / pobyt)" : "Nie"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground font-medium">Kontaktný e-mail:</span>
            <span className="font-bold text-foreground">{submittedData.email}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            type="button"
            onClick={resetForm}
            variant="outline"
            className="w-full sm:w-auto font-semibold gap-2 border-border"
          >
            <RefreshCw className="w-4 h-4" />
            Odoslať ďalší dopyt
          </Button>
          <a href="/" className="w-full sm:w-auto">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold gap-2">
              Návrat na domovskú stránku
              <ArrowRight className="w-4 h-4" />
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-3xl bg-card border border-border shadow-xl overflow-hidden ${className}`}>
      {/* Header banner */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 p-6 sm:p-8 text-white">
        <Badge className="bg-white/20 text-white hover:bg-white/20 text-xs uppercase font-bold mb-3 border-0">
          Nezáväzný dopyt na pobyt
        </Badge>
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Overte si voľné termíny a cenu
        </h3>
        <p className="text-sm sm:text-base text-amber-100 mt-2 max-w-xl leading-relaxed">
          Vyplňte formulár nižšie. Ceny sú uvedené za celý objekt a noc. Presná dostupnosť a výsledná kalkulácia závisia od zvoleného termínu a počtu nocí.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
        {/* Error alert top */}
        {submitError && (
          <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Dates row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="arrivalDate" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-600" />
              Dátum príchodu (Check-in) *
            </label>
            <Input
              id="arrivalDate"
              name="arrivalDate"
              type="date"
              required
              value={formData.arrivalDate}
              onChange={handleChange}
              className={`h-11 ${errors.arrivalDate ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.arrivalDate && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.arrivalDate}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="departureDate" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-600" />
              Dátum odchodu (Check-out) *
            </label>
            <Input
              id="departureDate"
              name="departureDate"
              type="date"
              required
              value={formData.departureDate}
              onChange={handleChange}
              className={`h-11 ${errors.departureDate ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.departureDate && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.departureDate}
              </p>
            )}
          </div>
        </div>

        {/* Guests row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label htmlFor="adults" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-600" />
              Počet dospelých (18+ rokov) *
            </label>
            <Input
              id="adults"
              name="adults"
              type="number"
              min={1}
              max={9}
              required
              value={formData.adults}
              onChange={handleChange}
              className={`h-11 ${errors.adults ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.adults && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.adults}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="children" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-600" />
              Počet detí (do 17 rokov)
            </label>
            <Input
              id="children"
              name="children"
              type="number"
              min={0}
              max={8}
              value={formData.children}
              onChange={handleChange}
              className={`h-11 ${errors.children ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.children && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.children}
              </p>
            )}
          </div>
        </div>

        {/* Total capacity info */}
        <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-xl border border-border/60 flex items-center justify-between">
          <span>Celkový počet hostí: <strong>{formData.adults + formData.children} z 9 maximálnych</strong></span>
          <span className="text-amber-600 font-semibold">3 spálne + obývačka</span>
        </div>

        {/* Pet option */}
        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 flex items-start gap-3">
          <Input
            id="hasPet"
            name="hasPet"
            type="checkbox"
            checked={formData.hasPet}
            onChange={handleChange}
            className="w-5 h-5 rounded border-amber-500/40 text-amber-600 focus:ring-amber-500 mt-0.5 shrink-0"
          />
          <div className="flex-1 text-sm">
            <label htmlFor="hasPet" className="font-bold text-foreground cursor-pointer flex items-center gap-2">
              <Dog className="w-4 h-4 text-amber-600" />
              Máme záujem o pobyt s domácim zvieraťom
            </label>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              Pobyt s malým vychovaným domácim zvieraťom (psík / mačka) je možný za jednorazový poplatok 15 € za celý pobyt.
            </p>
          </div>
        </div>

        <div className="border-t border-border/80 pt-4" />

        {/* Contact details row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <User className="w-4 h-4 text-amber-600" />
              Meno a priezvisko *
            </label>
            <Input
              id="name"
              name="name"
              type="text"
              required
              placeholder="napr. Ján Novák"
              value={formData.name}
              onChange={handleChange}
              className={`h-11 ${errors.name ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.name && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-600" />
              E-mailová adresa *
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jan.novak@example.sk"
              value={formData.email}
              onChange={handleChange}
              className={`h-11 ${errors.email ? "border-destructive focus-visible:ring-destructive" : ""}`}
            />
            {errors.email && (
              <p className="text-xs font-semibold text-destructive mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
            <Phone className="w-4 h-4 text-amber-600" />
            Telefónne číslo (odporúčame pre rýchle potvrdenie)
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+421 900 000 000"
            value={formData.phone}
            onChange={handleChange}
            className="h-11"
          />
        </div>

        {/* Note / Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-bold text-foreground mb-1.5 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-amber-600" />
            Poznámka k dopytu (voliteľné)
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Napr. máme požiadavku na detskú postieľku, aký je predpokladaný čas príchodu, otázka k wellness v okolí..."
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 placeholder:text-muted-foreground leading-relaxed resize-y"
          />
        </div>

        {/* GDPR consent checkbox */}
        <div className="pt-2">
          <div className="flex items-start gap-3">
            <Input
              id="gdprConsent"
              name="gdprConsent"
              type="checkbox"
              required
              checked={formData.gdprConsent}
              onChange={handleChange}
              className={`w-5 h-5 rounded mt-0.5 shrink-0 ${
                errors.gdprConsent ? "border-destructive" : "border-input text-amber-600 focus:ring-amber-500"
              }`}
            />
            <label htmlFor="gdprConsent" className="text-xs sm:text-sm text-muted-foreground leading-relaxed cursor-pointer select-none">
              Súhlasím so spracovaním mojich osobných údajov (meno, e-mail, telefón a údaje o pobyte) výhradne za účelom vypracovania cenovej ponuky, overenia dostupnosti a komunikácie o pobyte v Chate Skalnička v súlade s nariadením GDPR. Viac informácií nájdete v sekcii{" "}
              <a href="/ochrana-sukromia" target="_blank" className="text-amber-600 underline font-semibold hover:text-amber-700">
                Ochrana súkromia
              </a>.
            </label>
          </div>
          {errors.gdprConsent && (
            <p className="text-xs font-semibold text-destructive mt-1.5 ml-8 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.gdprConsent}
            </p>
          )}
        </div>

        {/* Submit button */}
        <div className="pt-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-13 sm:h-14 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-base sm:text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 gap-3"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Odosielam dopyt na pobyt...
              </>
            ) : (
              <>
                Odoslať nezáväzný dopyt na termín
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </Button>
          <div className="flex items-center justify-center gap-2 mt-3 text-xs text-muted-foreground text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Odoslanie dopytu Vás k ničomu nezaväzuje. Dostupnosť potvrdíme e-mailom.</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default InquiryForm;
