"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Heart, Zap } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl animate-pulse-glow"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 -z-5 overflow-hidden pointer-events-none">
        <Sparkles className="absolute top-1/4 left-1/4 w-8 h-8 text-accent/30 animate-float" />
        <Heart
          className="absolute top-1/3 right-1/4 w-6 h-6 text-secondary/30 animate-float"
          style={{ animationDelay: "1s" }}
        />
        <Zap
          className="absolute bottom-1/3 left-1/3 w-7 h-7 text-primary/30 animate-float"
          style={{ animationDelay: "2s" }}
        />
        <Sparkles
          className="absolute bottom-1/4 right-1/3 w-6 h-6 text-accent/30 animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Column - Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Formação de Facilitadores
            </div>

            <h1 className="font-serif font-bold text-5xl md:text-6xl lg:text-7xl text-foreground leading-tight text-balance">
              Kundalini
            </h1>

            <p className="font-serif text-2xl md:text-3xl text-foreground/80 text-balance">
              Um mergulho profundo no despertar da tua energia vital e no poder criador que habita em ti.
            </p>

            <div className="lg:hidden">
              <Image
                src="/images/certification-group.jpeg"
                alt="Grupo de facilitadoras certificadas em Ativação da Kundalini"
                width={600}
                height={500}
                className="w-full h-auto rounded-2xl shadow-xl"
              />
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              A Kundalini é a tua energia vital, o poder criador e transformador que habita em cada ser. Quando
              desperta, ela ascende pelos chakras, purificando bloqueios, expandindo a consciência e elevando tua
              vibração.
            </p>

            <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4 pt-6">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
                <Link href="#turmas">Ver Próximas Turmas</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                <Link href="#sobre">Saiba Mais</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="text-center space-y-2">
                <div className="font-serif text-4xl font-bold text-accent">12h</div>
                <div className="text-sm text-muted-foreground">de Formação Intensiva</div>
              </div>
              <div className="text-center space-y-2">
                <div className="font-serif text-4xl font-bold text-accent">6 meses</div>
                <div className="text-sm text-muted-foreground">de Acompanhamento</div>
              </div>
              <div className="text-center space-y-2">
                <div className="font-serif text-4xl font-bold text-accent">100%</div>
                <div className="text-sm text-muted-foreground">Vivencial</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <Image
              src="/images/certification-group.jpeg"
              alt="Grupo de facilitadoras certificadas em Ativação da Kundalini"
              width={600}
              height={500}
              className="w-full h-auto rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
