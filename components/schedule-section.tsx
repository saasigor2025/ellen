import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Laptop, User, Users } from "lucide-react"

export function ScheduleSection() {
  const presentialClasses = [
    {
      location: "Florianópolis",
      date: "06 de Dezembro",
      time: "9h às 19h",
    },
    {
      location: "Santos - SP",
      date: "13 de Dezembro",
      time: "9h às 19h",
    },
    {
      location: "Porto Alegre",
      date: "17 de Janeiro",
      time: "9h às 19h",
    },
  ]

  const onlineClasses = [
    {
      type: "Online - Grupo",
      location: "Via Zoom",
      date: "24 e 25 de Janeiro",
      time: "13h30 às 18h30",
      icon: Users,
      subtitle: "1º dia teoria • 2º dia práticas",
    },
    {
      type: "Online - Individual",
      location: "Aulas Gravadas + Encontro ao Vivo",
      date: "A partir de 1º de Dezembro",
      time: "Horários pré-combinados",
      icon: User,
    },
  ]

  return (
    <section id="turmas" className="relative py-20 lg:py-32">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
              <Calendar className="w-4 h-4" />
              Agenda
            </div>
            <h2 className="font-serif font-bold text-4xl md:text-5xl text-foreground">Próximas Turmas</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              As turmas são pequenas e as vagas são limitadas. Garante a tua inscrição agora!
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <MapPin className="w-6 h-6 text-accent" />
              <h3 className="font-serif font-bold text-2xl text-foreground">Turmas Presenciais</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {presentialClasses.map((classInfo, index) => (
                <Card
                  key={index}
                  className="p-6 space-y-4 hover:shadow-xl hover:border-accent/50 transition-all duration-300 bg-card group"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <Badge variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
                      Presencial
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-serif font-bold text-xl text-foreground">{classInfo.location}</h4>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-sm">{classInfo.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 text-accent" />
                        <span className="text-sm">{classInfo.time}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Laptop className="w-6 h-6 text-accent" />
              <h3 className="font-serif font-bold text-2xl text-foreground">Turmas Online</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {onlineClasses.map((classInfo, index) => (
                <Card
                  key={index}
                  className="p-6 space-y-4 hover:shadow-xl hover:border-accent/50 transition-all duration-300 bg-card group"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <classInfo.icon className="w-6 h-6 text-accent" />
                    </div>
                    <Badge variant="secondary" className="bg-accent/10 text-accent hover:bg-accent/20">
                      {classInfo.type}
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-serif font-bold text-xl text-foreground">{classInfo.location}</h4>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4 text-accent" />
                        <span className="text-sm">{classInfo.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4 text-accent" />
                        <span className="text-sm">{classInfo.time}</span>
                      </div>
                    </div>

                    {classInfo.subtitle && (
                      <p className="text-xs text-muted-foreground italic pt-2 border-t border-border">
                        {classInfo.subtitle}
                      </p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <Card className="p-8 bg-accent/5 border-accent/20 text-center max-w-2xl mx-auto">
            <p className="text-muted-foreground leading-relaxed">
              <span className="font-semibold text-foreground">Importante:</span> As turmas são pequenas, portanto as
              vagas são limitadas. Se tiveres alguma dúvida ou quiseres que eu te envie o link de pagamento para
              garantir a tua vaga, é só me chamar!
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
