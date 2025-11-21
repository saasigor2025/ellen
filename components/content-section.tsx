import { Card } from "@/components/ui/card"
import {
  Brain,
  Heart,
  Sparkles,
  Eye,
  Wind,
  Users,
  Music,
  Hand,
  Flame,
  Target,
  Shield,
  Lightbulb,
  Activity,
  BookOpen,
  Waves,
  Zap,
  Coffee,
  CircleDot,
  Flower2,
  Sun,
} from "lucide-react"

export function ContentSection() {
  const topics = [
    {
      icon: Sparkles,
      number: "1",
      title: "Kundalini",
      description: "Origem, história, mitos, significado espiritual, propósito do despertar e energia orgástica.",
    },
    {
      icon: Activity,
      number: "2",
      title: "Campo Energético",
      description: "Compreensão do campo energético e desenvolvimento da percepção e sensibilidade.",
    },
    {
      icon: CircleDot,
      number: "3",
      title: "Chakras",
      description: "Centros energéticos: localização, funções, correspondências e harmonização.",
    },
    {
      icon: BookOpen,
      number: "4",
      title: "Leis Herméticas",
      description: "Princípios universais que regem o fluxo energético e a manifestação.",
    },
    {
      icon: Hand,
      number: "5",
      title: "Toques de Liberação",
      description: "O toque como canal de liberação energética e movimentos das mãos.",
    },
    {
      icon: Target,
      number: "6",
      title: "Intenção",
      description: "Como a intenção direciona o fluxo energético e manifesta a cura.",
    },
    {
      icon: Eye,
      number: "7",
      title: "Glândula Pineal",
      description: "O portal da consciência e da expansão espiritual.",
    },
    {
      icon: Wind,
      number: "8",
      title: "Respiração",
      description: "Exercícios respiratórios para ativação e expansão energética.",
    },
    {
      icon: Users,
      number: "9",
      title: "Equipe de Contribuição",
      description: "Conexão com mentores e seres de luz, canalização e confiança espiritual.",
    },
    {
      icon: Music,
      number: "10",
      title: "Músicas e Frequências",
      description: "Vibrações sonoras que influenciam o campo energético e sugestões de playlists.",
    },
    {
      icon: Heart,
      number: "11",
      title: "Sensações Corporais",
      description: "O corpo como veículo de liberação, catarse e liberações emocionais.",
    },
    {
      icon: Waves,
      number: "12",
      title: "Sem Forma e Estrutura",
      description: "Sentir o que se apresenta e deixar fluir com confiança no processo.",
    },
    {
      icon: Shield,
      number: "13",
      title: "Acolhimento",
      description: "Como lidar com liberações emocionais e energéticas intensas.",
    },
    {
      icon: Brain,
      number: "14",
      title: "Meditação Guiada",
      description: "Técnicas de meditação para expansão da consciência.",
    },
    {
      icon: Coffee,
      number: "15",
      title: "Cacau Sagrado",
      description: "Planta de poder, medicina do coração e amplificador energético.",
    },
    {
      icon: Zap,
      number: "16",
      title: "Física Quântica",
      description: "Compreensão da energia sob a perspectiva da física quântica.",
    },
    {
      icon: Flame,
      number: "17",
      title: "Atendimentos Práticos",
      description: "Auto-ativação, atendimentos individuais e em grupo, online e presencial.",
    },
  ]

  return (
    <section id="conteudo" className="relative py-20 lg:py-32 bg-muted/30">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-secondary/5 rounded-full blur-2xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto relative">
            <div className="absolute -top-8 left-1/4 opacity-20">
              <Flower2 className="w-12 h-12 text-accent animate-float" />
            </div>
            <div className="absolute -top-8 right-1/4 opacity-20">
              <Sun className="w-12 h-12 text-primary animate-pulse-glow" />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
              <BookOpen className="w-4 h-4" />
              Conteúdo Completo
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-foreground">O Que Vais Aprender</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Uma formação completa e vivencial que abrange todos os aspectos necessários para compreender e facilitar o
              despertar da Kundalini de forma consciente e segura.
            </p>
          </div>

          {/* Topics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <Card
                key={index}
                className="p-6 space-y-4 hover:shadow-lg hover:border-accent/50 transition-all duration-300 bg-card/80 backdrop-blur-sm group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors">
                    <topic.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-sm text-accent/70">{topic.number}.</span>
                      <h3 className="font-serif font-semibold text-lg text-foreground">{topic.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{topic.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Structure Info */}
          <div className="grid md:grid-cols-2 gap-6 pt-8">
            <Card className="p-8 bg-gradient-to-br from-accent/5 to-transparent border-accent/20 relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-10">
                <Sparkles className="w-16 h-16 text-accent" />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground">Duração: 12 horas</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Formação intensiva com teoria e prática, conduzida de forma personalizada para respeitar o teu ritmo e
                  campo energético único.
                </p>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/20 relative overflow-hidden">
              <div className="absolute bottom-2 left-2 opacity-10">
                <Heart className="w-16 h-16 text-primary" />
              </div>
              <div className="space-y-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif font-bold text-2xl text-foreground">6 Meses de Suporte</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Acompanhamento contínuo com suporte, trocas energéticas, ativações e espaço para tirar dúvidas durante
                  todo o processo.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
