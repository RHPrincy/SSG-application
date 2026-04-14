import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Le nom est requis").max(100, "100 caractères maximum"),
  email: z.string().trim().email("Adresse email invalide").max(255, "255 caractères maximum"),
  company: z.string().trim().max(100, "100 caractères maximum").optional(),
  message: z.string().trim().min(1, "Le message est requis").max(2000, "2000 caractères maximum"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSending(true);
    try {
      const id = crypto.randomUUID();
      const { error } = await supabase.functions.invoke('send-transactional-email', {
        body: {
          templateName: 'contact-notification',
          recipientEmail: data.email,
          idempotencyKey: `contact-${id}`,
          templateData: {
            name: data.name,
            email: data.email,
            company: data.company || '',
            message: data.message,
          },
        },
      });
      if (error) throw error;
      toast({
        title: "Message envoyé ✓",
        description: `Merci ${data.name}, nous vous répondrons sous 24h.`,
      });
      reset();
    } catch (err) {
      console.error('Contact form error:', err);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact-form" className="py-20 bg-secondary">
      <div className="container max-w-2xl">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-blue uppercase tracking-wider mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Parlons de votre projet
          </h2>
          <p className="text-muted-foreground">
            Remplissez le formulaire et nous vous recontacterons rapidement.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="p-8 rounded-2xl bg-card shadow-card border border-border space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label htmlFor="name">Nom *</Label>
              <Input id="name" placeholder="Jean Dupont" {...register("name")} />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" placeholder="jean@entreprise.com" {...register("email")} />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="company">Entreprise</Label>
            <Input id="company" placeholder="Nom de votre entreprise" {...register("company")} />
            {errors.company && <p className="text-sm text-destructive">{errors.company.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              placeholder="Décrivez votre besoin en quelques lignes..."
              rows={5}
              {...register("message")}
            />
            {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full text-base" disabled={sending}>
            {sending ? (
              <>
                <Loader2 size={18} className="animate-spin" /> Envoi en cours…
              </>
            ) : (
              <>
                <Send size={18} /> Envoyer le message
              </>
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
