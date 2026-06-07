import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ConsultationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  type: "consultation" | "corporate";
}

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const SEND_MESSAGE_URL = `${API_URL}/api/send-message`;
const TG_BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string | undefined;
const TG_CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string | undefined;

const sendToTelegramDirect = async (text: string) => {
  if (!TG_BOT_TOKEN || !TG_CHAT_ID || TG_BOT_TOKEN === "your_bot_token_here") return null;
  try {
    const r = await fetch(`https://api.telegram.org/bot${TG_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TG_CHAT_ID, text, parse_mode: "HTML" }),
    });
    const data = await r.json();
    return data?.ok ? { ok: true } : { ok: false, error: data?.description };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
};

const ConsultationDialog = ({ isOpen, onClose, type }: ConsultationDialogProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const typeLabel = type === "consultation" ? "Консультація" : "Корпоративна пропозиція";

    const text = [
      `📩 <b>Нова заявка: ${typeLabel}</b>`,
      ``,
      `👤 <b>Ім'я:</b> ${formData.name}`,
      `📞 <b>Телефон:</b> ${formData.phone}`,
      formData.email ? `📧 <b>Email:</b> ${formData.email}` : null,
      formData.company ? `🏢 <b>Компанія:</b> ${formData.company}` : null,
      formData.message ? `💬 <b>Повідомлення:</b>\n${formData.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    let result: { ok: boolean; error?: string } | null = null;

    try {
      const response = await fetch(SEND_MESSAGE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (response.ok) {
        result = await response.json();
      } else {
        result = { ok: false, error: `HTTP ${response.status}` };
      }
    } catch (e) {
      result = { ok: false, error: (e as Error).message };
    }

    if (!result?.ok) {
      const fallback = await sendToTelegramDirect(text);
      if (fallback) result = fallback;
    }

    if (result?.ok) {
      toast({
        title: "✅ Успішно відправлено!",
        description: "Ми зв'яжемося з вами найближчим часом.",
      });
      setFormData({ name: "", phone: "", email: "", company: "", message: "" });
      onClose();
    } else {
      toast({
        title: "❌ Помилка",
        description: "Не вдалося відправити заявку. Спробуйте пізніше.",
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Dialog */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="bg-card rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
                <h2 className="text-2xl font-serif font-bold text-foreground">
                  {type === "consultation"
                    ? "Замовити консультацію"
                    : "Корпоративна пропозиція"}
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Ім'я <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ваше ім'я"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Телефон <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+380 50 123 45 67"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    disabled={isSubmitting}
                  />
                </div>

                {type === "corporate" && (
                  <div className="space-y-2">
                    <Label htmlFor="company">Компанія</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Назва компанії"
                      disabled={isSubmitting}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="message">Повідомлення</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Розкажіть про ваші потреби..."
                    rows={4}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="flex-1"
                  >
                    Скасувати
                  </Button>
                  <Button
                    type="submit"
                    variant="gradient"
                    disabled={isSubmitting}
                    className="flex-1 gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Відправка...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Відправити
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ConsultationDialog;
