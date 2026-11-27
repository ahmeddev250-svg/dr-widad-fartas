import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Clock, MessageCircle, Phone, X } from 'lucide-react';
import { Language, SERVICES_DATA } from '../data/clinicData';
import { PRACTICE } from '../config/practice';
import { TRANSLATIONS } from '../i18n/translations';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  initialServiceId?: string;
}

function getNextOpenDateString(): string {
  const date = new Date();
  // Move to tomorrow if past afternoon, or today if open
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function generateSlotsForDate(dateStr: string): string[] {
  if (!dateStr) return [];
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(y, m - 1, d);
  const daySchedule = PRACTICE.schedule[parsed.getDay()];
  if (!daySchedule || daySchedule.closed) return [];

  const [openH, openM] = daySchedule.open.split(':').map(Number);
  const [closeH, closeM] = daySchedule.close.split(':').map(Number);

  const startMinutes = openH * 60 + openM;
  const endMinutes = closeH * 60 + closeM;

  const slots: string[] = [];
  for (let mins = startMinutes; mins + 30 <= endMinutes; mins += 30) {
    const h = String(Math.floor(mins / 60)).padStart(2, '0');
    const min = String(mins % 60).padStart(2, '0');
    slots.push(`${h}:${min}`);
  }
  return slots;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  lang,
  initialServiceId,
}) => {
  const t = TRANSLATIONS[lang];
  const [serviceId, setServiceId] = useState<string>(initialServiceId || SERVICES_DATA[0].id);
  const [selectedDate, setSelectedDate] = useState<string>(getNextOpenDateString);
  const [selectedSlot, setSelectedSlot] = useState<string>('09:30');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  useEffect(() => {
    if (initialServiceId) {
      setServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const availableSlots = useMemo(() => generateSlotsForDate(selectedDate), [selectedDate]);

  useEffect(() => {
    if (availableSlots.length > 0 && !availableSlots.includes(selectedSlot)) {
      setSelectedSlot(availableSlots[0]);
    }
  }, [availableSlots, selectedSlot]);

  if (!isOpen) return null;

  const isClosedDay = availableSlots.length === 0;
  const selectedService =
    SERVICES_DATA.find((s) => s.id === serviceId)?.title[lang] || SERVICES_DATA[0].title[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isClosedDay) return;

    const message =
      lang === 'fr'
        ? `Bonjour Dr. Widad Fartas, je souhaite prendre rendez-vous :\n• Soin : ${selectedService}\n• Date : ${selectedDate}\n• Créneau : ${selectedSlot}\n• Nom : ${patientName || 'Patient'}\n• Téléphone : ${patientPhone || '-'}${notes ? `\n• Notes : ${notes}` : ''}`
        : `السلام عليكم الدكتورة وداد فرطاس، أود حجز موعد:\n• الخدمة: ${selectedService}\n• التاريخ: ${selectedDate}\n• التوقيت: ${selectedSlot}\n• الاسم: ${patientName || 'مريض'}\n• الهاتف: ${patientPhone || '-'}${notes ? `\n• ملاحظات: ${notes}` : ''}`;

    const url = `${PRACTICE.whatsappHref}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-[28px] bg-white border border-border shadow-elevated p-6 sm:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="appointment-modal-title"
              className="font-display font-bold text-2xl text-foreground"
            >
              {t.modal.title}
            </h2>
            <p className="text-sm text-muted-foreground">{t.modal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-secondary hover:bg-primary-soft flex items-center justify-center text-foreground transition-colors shrink-0"
            aria-label={t.modal.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Service */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-foreground">
              {t.modal.serviceLabel}
            </label>
            <select
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {SERVICES_DATA.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.title[lang]}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{t.modal.dateLabel}</span>
            </label>
            <input
              type="date"
              value={selectedDate}
              min={getNextOpenDateString()}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          {/* Dynamic 30-Minute Slots */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Clock className="w-4 h-4 text-primary" />
              <span>{t.modal.slotLabel}</span>
            </label>

            {isClosedDay ? (
              <div className="p-3.5 rounded-xl bg-warm-soft border border-warm/40 text-sm font-medium text-foreground">
                {t.modal.closedNotice}
              </div>
            ) : (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 max-h-40 overflow-y-auto p-1">
                {availableSlots.map((slot) => {
                  const active = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2 px-2 rounded-xl text-xs font-semibold tabular-nums border transition-all ${
                        active
                          ? 'bg-primary text-white border-primary shadow-soft'
                          : 'bg-secondary/60 text-foreground border-border hover:bg-primary-soft'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-foreground">
                {t.modal.nameLabel}
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={t.modal.namePlaceholder}
                required
                className="w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-foreground">
                {t.modal.phoneLabel}
              </label>
              <input
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder={t.modal.phonePlaceholder}
                required
                className="w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-foreground">
              {t.modal.notesLabel}
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.modal.notesPlaceholder}
              className="w-full rounded-xl border border-input bg-white px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={isClosedDay}
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-primary-deep disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-glow transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.modal.submitWhatsapp}</span>
            </button>

            <a
              href={PRACTICE.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-border bg-secondary/70 hover:bg-primary-soft text-foreground font-semibold text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>{t.modal.callInstead}</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
