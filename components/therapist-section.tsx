import { Card } from "@/components/ui/card"
import { Heart, Star } from "lucide-react"
import Image from "next/image"

export function TherapistSection() {
  return (
    <section id="terapeuta" className="relative py-20 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Card className="overflow-hidden bg-card/80 backdrop-blur-sm">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Image Side */}
              <div className="relative h-[500px] md:h-auto">
                <Image
                  src="/images/img-8045.jpg"
                  alt="Ellen Kwiatkowski - Terapeuta Integrativa"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Side */}
              <div className="p-8 md:p-12 space-y-6 flex flex-col justify-center">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
                    <Star className="w-4 h-4" />
                    Facilitadora
                  </div>
                  <h2 className="font-serif font-bold text-3xl md:text-4xl text-foreground">Ellen Kwiatkowski</h2>
                  <p className="text-lg font-medium text-primary">Terapeuta Integrativa (Corpo - Mente - Espírito)</p>
                </div>

                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Com <span className="font-semibold text-foreground">4 anos de experiência</span> como Terapeuta
                    Integrativa, busco trabalhar o ser como um todo, unindo técnicas energéticas voltadas para o
                    autoconhecimento, expansão da consciência e despertar espiritual.
                  </p>
                  <p>
                    Sempre com o propósito de elevar a tua frequência, liberar bloqueios, resgatar o teu poder interior
                    e te reconectar com a tua essência e com a Fonte Divina.
                  </p>
                  <div className="p-4 bg-accent/5 border-l-4 border-accent rounded-r space-y-2">
                    <div className="flex items-center gap-2 text-accent">
                      <Heart className="w-5 h-5" />
                      <span className="font-semibold text-foreground">Minha Jornada</span>
                    </div>
                    <p className="text-sm">
                      Trabalhar com o Despertar da Kundalini transformou profundamente a minha vida — foi um verdadeiro
                      renascimento. Conhecer e vivenciar o despertar dessa energia sagrada me trouxe mais força,
                      presença, poder pessoal e clareza de propósito.
                    </p>
                  </div>
                  <p>
                    Por isso, escolhi compartilhar esse caminho e levar essa experiência de transformação e reconexão a
                    outras pessoas que também sentem o chamado de despertar a sua própria luz. ✨
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
