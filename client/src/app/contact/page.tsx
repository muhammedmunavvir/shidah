"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Send,
} from "lucide-react";
import { toast } from "sonner";

const STORE_PHONE = "+91 8592980406";
const STORE_WHATSAPP = "918592980406";
const STORE_EMAIL = "shidahh26@gmail.com";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      toast.error("Please enter your name and message.");
      return;
    }

    const formattedText = [
      `Hello Shidah Team,`,
      `Name: ${name.trim()}`,
      email.trim() ? `Contact: ${email.trim()}` : null,
      subject.trim() ? `Subject: ${subject.trim()}` : null,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(
      formattedText
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your message!");
  };

  const handleEmailFallback = () => {
    if (!name.trim() || !message.trim()) {
      toast.error("Please enter your name and message first.");
      return;
    }

    const mailSubject = subject.trim() || `Store Inquiry from ${name.trim()}`;
    const mailBody = [
      `Name: ${name.trim()}`,
      email.trim() ? `Reply To: ${email.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${STORE_EMAIL}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(mailBody)}`;
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white dark:bg-black text-gray-900 dark:text-white py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Header */}
          <div className="text-center space-y-3">
            <span className="inline-block px-3 py-1 text-xs uppercase tracking-wider rounded-full bg-black/5 dark:bg-white/10">
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold">Contact Shidah</h1>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">
              Questions about sizing, upcoming collections, or your order? Reach
              out directly and we&apos;ll respond as quickly as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {/* Store Info */}
            <div className="md:col-span-2 space-y-4">
              <Card className="border-black/10 dark:border-white/15 bg-neutral-50/70 dark:bg-neutral-950/70">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Location</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Kozhikode, Kerala - 673001, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Phone / WhatsApp</p>
                      <a
                        href={`tel:${STORE_PHONE.replace(/\s+/g, "")}`}
                        className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline"
                      >
                        {STORE_PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Email</p>
                      <a
                        href={`mailto:${STORE_EMAIL}`}
                        className="text-sm text-neutral-600 dark:text-neutral-400 hover:underline break-all"
                      >
                        {STORE_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 text-amber-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold">Support Hours</p>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        Mon – Sat, 10:00 AM – 7:00 PM IST
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${STORE_WHATSAPP}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 px-4 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                </CardContent>
              </Card>
            </div>

            {/* Inquiry Form */}
            <Card className="md:col-span-3 border-black/10 dark:border-white/15 bg-neutral-50/70 dark:bg-neutral-950/70">
              <CardContent className="p-6">
                <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name">Your Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email">
                        Email or Phone (optional)
                      </Label>
                      <Input
                        id="contact-email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-subject">Subject (optional)</Label>
                    <Input
                      id="contact-subject"
                      placeholder="Size inquiry, order help, custom request..."
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">Message</Label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Write your message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <Button type="submit" className="flex-1 gap-2">
                      <Send className="w-4 h-4" />
                      Send via WhatsApp
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleEmailFallback}
                      className="flex-1 gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Send via Email
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
