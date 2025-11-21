import { Card } from "@/components/ui/card"
import { Brain, Heart, Sparkles, Target, Users, Zap, Flower2, Orbit, Gem, Star } from "lucide-react"
import { TherapyCarousel } from "./therapy-carousel"

export function AboutSection() {
  const features = [
    {
      icon: Sparkles,
      title: "Energia Vital",
      description: "Desperta e harmoniza a tua energia Kundalini de forma consciente e segura.",
    },
    {
      icon: Brain,
      title: "Expansão da Consciência",
      description: "Eleva tua frequência vibracional e reconecta-te com tua essência divina.",
    },
    {
      icon: Heart,
      title: "Cura Profunda",
      description: "Libera bloqueios emocionais, físicos e energéticos acumulados.",
    },
    {
      icon: Target,
      title: "Propósito Elevado",
      description: "Alinha-te ao teu propósito mais alto e manifesta tua luz interior.",
    },
    {
      icon: Users,
      title: "Facilita em Outros",
      description: "Aprende a conduzir o despertar da Kundalini em outras pessoas.",
    },
    {
      icon: Zap,
      title: "Transformação Real",
      description: "Experiência prática que transforma profundamente tua vida e caminho espiritual.",
    },
  ]

  return (
    <section id="sobre" className="relative py-20 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-2xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Heart className="w-4 h-4" />
              Sobre a Formação
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-foreground">O Que É a Kundalini?</h2>
            <div className="text-lg text-muted-foreground leading-relaxed space-y-4">
              <div className="flex items-start gap-3">
                <Flower2 className="w-6 h-6 text-accent shrink-0 mt-1" />
                <p>A Kundalini é a tua energia vital, o poder criador e transformador que habita em cada ser.</p>
              </div>
              <div className="flex items-start gap-3">
                <Orbit className="w-6 h-6 text-accent shrink-0 mt-1" />
                <p>
                  Quando desperta, ela ascende pelos chakras, purificando bloqueios, expandindo a consciência e elevando
                  tua vibração.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Gem className="w-6 h-6 text-accent shrink-0 mt-1" />
                <p>Reconectando-te com tua essência e com a energia divina que flui em tudo o que existe.</p>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <TherapyCarousel />

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 space-y-4 hover:shadow-lg transition-shadow duration-300 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-xl text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>

          {/* Method Info */}
          <Card className="p-8 md:p-12 bg-accent/5 border-accent/20 relative overflow-hidden">
            <div className="absolute top-4 right-4 opacity-10">
              <Star className="w-20 h-20 text-accent animate-pulse-glow" />
            </div>
            <div className="absolute bottom-4 left-4 opacity-10">
              <Flower2 className="w-16 h-16 text-primary animate-float" />
            </div>
            <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-3xl text-foreground">Método 100% Seguro</h3>
              <div className="space-y-4 text-lg">
                <div className="flex items-start gap-3 text-left max-w-2xl mx-auto">
                  <Zap className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <p className="text-muted-foreground leading-relaxed">
                    A Formação em Ativação da Kundalini é um método 100% seguro, que te ensina a compreender e a
                    conduzir essa energia de forma consciente e amorosa.
                  </p>
                </div>
                <div className="flex items-start gap-3 text-left max-w-2xl mx-auto">
                  <Heart className="w-6 h-6 text-accent shrink-0 mt-1" />
                  <p className="text-muted-foreground leading-relaxed">
                    Durante o processo, tu aprende a despertar e harmonizar a tua própria energia, e também a facilitar
                    o despertar da Kundalini em outras pessoas, tornando-te um canal de transformação, cura e reconexão
                    espiritual.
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
