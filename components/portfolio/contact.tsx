"use client";

import emailjs from "@emailjs/browser";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ContactContent, ContactMessageInput } from "@/lib/types";
import { Reveal } from "@/components/portfolio/reveal";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  budget: "",
  message: "",
};

const emailJsConfig = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "service_jwe2i7o",
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "template_xywf6xc",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "xaXiDx6V6nWk2B-td",
};

export function Contact({ contact }: { contact: ContactContent }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);

    const payload: ContactMessageInput = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      budget: Number(form.budget),
      message: form.message,
    };

    const apiSavePromise = axios.post("/api/contact", payload).catch((error: unknown) => {
      console.error(
        "Contact API request failed",
        axios.isAxiosError(error) ? error.response?.data?.error ?? error.message : error,
      );
      return null;
    });

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        {
          from_name: `${form.firstName} ${form.lastName}`,
          to_name: "Muhammad Rizwan Malik",
          from_email: form.email,
          to_email: contact.email,
          message: `Budget: ${payload.budget}$ \n${form.message}`,
        },
        emailJsConfig.publicKey,
      );

      await apiSavePromise;

      setStatus("Thank you! I will get back to you as soon as possible.");
      setForm(initialForm);
    } catch (error) {
      console.error("EmailJS send failed", error);
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong! Kindly check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <footer id="contact" className="bg-primary px-6 py-12 md:py-20 lg:px-32">
        <div className="mx-auto max-w-360">
          <div className="grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="rounded-lg border border-white/10 bg-primary-dark/45 p-6 shadow-xl shadow-black/10 lg:p-8">
              <Link href="/" className="flex cursor-pointer text-[40px] font-medium text-secondary">
                PORT<span className="text-white">folio</span>
              </Link>
              <p className="mt-4 leading-7 text-white/75">{contact.summary}</p>

              <div className="mt-8 grid gap-4">
                <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm text-gradient">Email</p>
                  <p className="mt-1 wrap-break-word text-white/90">{contact.email}</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                  <p className="text-sm text-gradient">Phone</p>
                  <p className="mt-1 text-white/90">{contact.phone}</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-white/82 hover:border-secondary hover:text-white"
                >
                  <Image src="/icons/linkedin.webp" alt="" width={18} height={18} />
                  LinkedIn
                </a>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-full border border-white/10 px-4 text-sm text-white/82 hover:border-secondary hover:text-white"
                >
                  <Image
                    src="/icons/github.webp"
                    alt=""
                    width={18}
                    height={18}
                    className="rounded-xl bg-white p-[0.1rem]"
                  />
                  GitHub
                </a>
              </div>
            </div>

            <div className="w-full rounded-lg border border-white/10 bg-primary-dark/55 p-6 shadow-xl shadow-black/10 lg:p-8">
              <h2 className="text-[32px] leading-tight md:text-[40px]">Let&apos;s Work Together</h2>
              <p className="mt-3 max-w-2xl leading-7 text-white/70">
                Tell me a little about the project, timeline, or budget and I&apos;ll get back
                to you as soon as possible.
              </p>
              <Reveal className="mt-8">
                <form onSubmit={handleSubmit} autoComplete="off">
                  <div className="grid w-full grid-cols-1 gap-x-5 gap-y-6 md:grid-cols-2 md:gap-x-6">
                    <div className="flex flex-col">
                      <label htmlFor="firstName">Your First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        id="firstName"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                        className="rounded-md border border-white/10 text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="lastName">Your Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        id="lastName"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                        className="rounded-md border border-white/10 text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="rounded-md border border-white/10 text-white"
                      />
                    </div>
                    <div className="flex flex-col">
                      <label htmlFor="budget">Budget</label>
                      <input
                        type="number"
                        name="budget"
                        id="budget"
                        placeholder="In $"
                        value={form.budget}
                        onChange={handleChange}
                        required
                        className="rounded-md border border-white/10 text-white"
                      />
                    </div>
                  </div>
                  <div className="mt-6 flex flex-col">
                    <label htmlFor="message">Message</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      required
                      className="rounded-md border border-white/10 text-white"
                    />
                  </div>
                  {status ? (
                    <p className="mt-5 rounded-md border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-white/80">
                      {status}
                    </p>
                  ) : null}
                  <button
                    type="submit"
                    disabled={loading}
                    className="background-gradient mt-8 rounded-full px-8 py-3 font-medium disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Contact Me"}
                  </button>
                </form>
              </Reveal>
            </div>
          </div>
        </div>
      </footer>
      <p className="w-full bg-primary-dark px-5 py-3 text-center text-[10px] md:text-[14px]">
        All Rights Reserved - Muhammad Rizwan Malik - @{new Date().getFullYear()} - NextJs
      </p>
    </>
  );
}
