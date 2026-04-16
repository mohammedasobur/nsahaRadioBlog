import { useState } from "react";
import { Helmet } from "react-helmet-async";
import TopBar from "@/components/layout/TopBar";
import MainNav from "@/components/layout/MainNav";
import Footer from "@/components/layout/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  { icon: MapPin, title: "Address", text: "Tamale, Northern Region, Ghana" },
  { icon: Phone, title: "Phone", text: "+233 XX XXX XXXX" },
  { icon: Mail, title: "Email", text: "info@nsaharadio.com" },
  { icon: Clock, title: "Working Hours", text: "24/7 Broadcasting" },
];

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success("Message sent! We will get back to you soon.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Us | N'Saha Radio 96.3 FM</title>
        <meta name="description" content="Get in touch with N'Saha Radio 96.3 FM. We'd love to hear from you." />
      </Helmet>
      <TopBar />
      <MainNav />

      <section className="container py-12">
        <h1 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-muted-foreground max-w-xl mb-10">Have a news tip, feedback, or inquiry? Reach out to us.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactInfo.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-card border border-border rounded-lg p-5 text-center">
              <Icon className="mx-auto text-primary mb-2" size={28} />
              <h3 className="font-heading font-semibold text-sm mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            <Input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <Input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <Input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="sm:col-span-2"
              required
            />
            <Textarea
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="sm:col-span-2 resize-none"
              required
            />
            <Button type="submit" disabled={loading} className="sm:col-span-2">
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
