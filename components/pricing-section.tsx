import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, MapPin, Laptop, User, CreditCard } from "lucide-react"
import Link from "next/link"

export function PricingSection() {
  const pricingPlans = [
    {
      icon: MapPin,
      title: "Turmas Presenciais",
      subtitle: "Florianópolis, Santos ou Porto Alegre",
      originalPrice: "R$ 1.598,00",
      blackFridayPrice: "R$ 1.298,00",
      features: [
        "Formação completa de 12 horas",
        "Experiência imersiva presencial",
        "6 meses de acompanhamento",
        "Material didático completo",
        "Certificado de conclusão",
        "Suporte contínuo via WhatsApp",
      ],
      popular: true,
    },
    {
      icon: Laptop,
      title: "Online em Grupo",
      subtitle: "Via Zoom - 24 e 25 de Janeiro",
      originalPrice: "R$ 1.298,00",
      blackFridayPrice: "R$ 1.098,00",
      features: [
        "Formação completa de 12 horas",
        "2 dias intensivos via Zoom",
        "6 meses de acompanhamento",
        "Material didático digital",
        "Certificado de conclusão",
        "Suporte contínuo via WhatsApp",
      ],
    },
    {
      icon: User,
      title: "Online Individual",
      subtitle: "Aulas gravadas + encontro ao vivo",
      originalPrice: "R$ 1.298,00",
      blackFridayPrice: "R$ 698,00",
      features: [
        "Aulas teóricas gravadas",
        "Encontro ao vivo para práticas",
        "Flexibilidade de horários",
        "6 meses de acompanhamento",
        "Certificado de conclusão",
        "Disponível a partir de 1º/12",
      ],
      featured: true,
    },
  ]

  return (
    <section id="investimento" className="relative py-20 lg:py-32 bg-muted/30">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              Investimento
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-foreground">Valores da Formação</h2>
            <Badge variant="secondary" className="bg-accent text-accent-foreground text-base px-4 py-2">
              🎉 Promoção Black Friday - Válida até 30/11
            </Badge>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, index) => (
              <Card
                key={index}
                className={`p-8 space-y-6 hover:shadow-xl transition-all duration-300 relative ${
                  plan.featured
                    ? "border-2 border-accent bg-accent/5"
                    : plan.popular
                      ? "border-2 border-primary/50 bg-primary/5"
                      : "bg-card"
                }`}
              >
                {plan.featured && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">Melhor Custo</Badge>
                )}
                {plan.popular && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Mais Popular</Badge>
                )}

                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <plan.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-2xl text-foreground">{plan.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{plan.subtitle}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-muted-foreground line-through">{plan.originalPrice}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif font-bold text-4xl text-accent">{plan.blackFridayPrice}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Promoção válida até 30/11</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  className={`w-full ${plan.featured || plan.popular ? "bg-accent hover:bg-accent/90" : ""}`}
                  variant={plan.featured || plan.popular ? "default" : "outline"}
                >
                  <Link href="#contato">Garantir Minha Vaga</Link>
                </Button>
              </Card>
            ))}
          </div>

          {/* Payment Info */}
          <Card className="p-8 bg-card/80 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                <CreditCard className="w-8 h-8 text-accent" />
              </div>
              <div className="flex-1 space-y-2">
                <h3 className="font-serif font-bold text-xl text-foreground">Formas de Pagamento</h3>
                <p className="text-muted-foreground">
                  Pagamento via <span className="font-semibold text-foreground">PIX</span> ou{" "}
                  <span className="font-semibold text-foreground">cartão de crédito</span> (até 2x sem juros ou até 12x
                  com taxa da operadora).
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
