"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MessageCircle, Instagram } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contato" className="relative py-20 lg:py-32 bg-muted/30">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-card/80 backdrop-blur-sm text-center space-y-8">
            <div className="space-y-4">
              <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">
                Pronta para Despertar a Tua Kundalini?
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Essa formação é um chamado da tua alma. Um convite para mergulhar profundamente no teu próprio
                despertar, liberar bloqueios, expandir a consciência e reconectar-te com o poder criador que habita em
                ti.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground min-w-[200px]"
                onClick={() =>
                  window.open(
                    "https://wa.me/5548999999999?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20a%20Formação%20em%20Ativação%20da%20Kundalini",
                    "_blank",
                  )
                }
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="min-w-[200px] bg-transparent"
                onClick={() => window.open("https://instagram.com/ellenkwiatkowski", "_blank")}
              >
                <Instagram className="w-5 h-5 mr-2" />
                Instagram
              </Button>
            </div>

            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Se tiveres alguma dúvida ou quiseres que eu te envie o link de pagamento para garantir a tua vaga, é só
                me chamar! ✨🪷
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
