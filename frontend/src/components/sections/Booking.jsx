import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { services } from "../../data/services";
import { site, timeSlots } from "../../data/site";

const initial = { date: "", time: "", name: "", phone: "", email: "", notes: "" };
const input = "w-full rounded-md border border-blush-deep bg-white px-4 py-3 text-sm outline-none transition focus:border-wine focus:ring-2 focus:ring-wine/15";
const chip = (active, extra = "rounded-md") => `${extra} border px-4 py-2 text-xs transition-colors duration-200 ${active ? "border-wine bg-wine text-white" : "border-blush-deep text-ink hover:border-wine"}`;
const Label = ({ n, children }) => <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">{n} · {children}</p>;
const Err = ({ msg }) => msg ? <p className="mt-2 text-xs text-wine">{msg}</p> : null;

export default function Booking({ service, setService }) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  };
  const onChange = (e) => setField(e.target.name, e.target.value);
  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!service) err.service = "Please choose a service.";
    if (!form.date) err.date = "Please pick a date.";
    if (!form.time) err.time = "Please pick a time.";
    if (!form.name.trim()) err.name = "Your name is required.";
    if (!form.phone.trim()) err.phone = "Your phone number is required.";
    setErrors(err);
    if (Object.keys(err).length) return;
    const message = [
      `Hello ${site.fullName}! I'd like to book an appointment.`,
      `Service: ${service}`, `Date: ${form.date}`, `Time: ${form.time}`, `Name: ${form.name}`, `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`, form.notes && `Notes: ${form.notes}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setSent(true);
  };
  const reset = () => { setSent(false); setForm(initial); setService(""); };

  return (
    <section id="booking" className="py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.8fr] lg:px-10">
        <div><SectionHeading eyebrow="Appointments" title="Reserve your" accent="chair." /><Reveal delay={0.1}><p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">Choose your look, pick a day and a time, and leave your details. You will get a confirmation message once your slot is secured. For weddings, ask about trials and on-location bookings.</p></Reveal></div>
        <Reveal delay={0.1}>
          <div className="rounded-2xl bg-white p-6 shadow-lg shadow-blush-deep/40 sm:p-10">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-wine text-2xl text-white"><FiCheck /></span>
                  <h3 className="mt-6 font-serif text-3xl">Request ready to send</h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm text-muted">WhatsApp should have opened with your details. Send the message there and we will confirm your slot shortly.</p>
                  <button onClick={reset} className="mt-6 text-xs uppercase tracking-[0.2em] text-wine underline underline-offset-4">Make another booking</button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="space-y-8">
                  <div><Label n="1">Choose a service</Label><div className="flex flex-wrap gap-2">{services.map((s) => <button type="button" key={s.title} onClick={() => { setService(s.title); setErrors((e) => ({ ...e, service: undefined })); }} className={chip(service === s.title)}>{s.title}</button>)}</div><Err msg={errors.service} /></div>
                  <div><Label n="2">Preferred date</Label><input type="date" name="date" value={form.date} min={new Date().toISOString().split("T")[0]} onChange={onChange} className={`${input} sm:max-w-[220px]`} /><Err msg={errors.date} /></div>
                  <div><Label n="3">Available times</Label><div className="flex flex-wrap gap-2">{timeSlots.map((t) => <button type="button" key={t} onClick={() => setField("time", t)} className={chip(form.time === t, "rounded-full")}>{t}</button>)}</div><Err msg={errors.time} /></div>
                  <div><Label n="4">Your details</Label><div className="grid gap-4 sm:grid-cols-2"><div><input name="name" placeholder="Full name" value={form.name} onChange={onChange} className={input} /><Err msg={errors.name} /></div><div><input name="phone" placeholder="Phone / WhatsApp" value={form.phone} onChange={onChange} className={input} /><Err msg={errors.phone} /></div></div><input type="email" name="email" placeholder="Email (optional)" value={form.email} onChange={onChange} className={`${input} mt-4`} /><textarea name="notes" rows={4} placeholder="Anything we should know? (skin concerns, inspiration, number of people)" value={form.notes} onChange={onChange} className={`${input} mt-4 resize-none`} /></div>
                  <Button as="button" type="submit" variant="dark">Submit booking</Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
