"use client";
import { useState } from "react";

export default function DemoForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-lg border border-sky/40 bg-[#1B1F27] p-8 text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-amberbrand/20 text-amberbrand grid place-items-center text-xl font-bold">
          ✓
        </div>
        <h3 className="font-head font-bold text-2xl text-white mt-4">
          Demo request received
        </h3>
        <p className="text-sm text-stone-300 mt-2">
          Our Nexwork AI Automation team will reach out within 24 hours with a custom
          workflow walkthrough.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-white/25 px-5 py-2 text-xs font-bold text-white hover:border-amberbrand hover:text-amberbrand transition-colors"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      {[
        ["name", "Full name", "text", "e.g. Gaurav Singh"],
        ["email", "Work email", "email", "name@company.com"],
        ["company", "Company", "text", "Your organization"],
      ].map(([n, l, t, ph]) => (
        <label key={n} className="grid gap-1.5 text-sm text-stone-300">
          {l}
          <input
            name={n}
            type={t}
            placeholder={ph}
            required
            className="bg-[#1E1C1A] border border-white/15 px-3.5 py-2.5 text-white placeholder:text-stone-500 focus:border-amberbrand focus:outline-none"
          />
        </label>
      ))}
      <label className="grid gap-1.5 text-sm text-stone-300">
        What would you like to automate?
        <textarea
          name="need"
          rows="4"
          required
          placeholder="Tell us about your support, sales CRM, or reporting workflows..."
          className="bg-[#1E1C1A] border border-white/15 px-3.5 py-2.5 text-white placeholder:text-stone-500 focus:border-amberbrand focus:outline-none"
        />
      </label>
      <button
        type="submit"
        className="mt-2 rounded-full bg-amberbrand text-[#141414] font-bold px-6 py-3 hover:bg-sun transition-colors"
      >
        Request demo
      </button>
    </form>
  );
}
