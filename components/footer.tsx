import { Heart, Sparkles } from "lucide-react"

export function Footer() {
  return (
    <footer className="relative bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              <span className="font-serif font-semibold text-lg text-foreground">Ellen Kwiatkowski</span>
            </div>

            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <span>Feito com</span>
              <Heart className="w-4 h-4 text-accent fill-accent" />
              <span>para transformação e reconexão</span>
            </div>

            <div className="text-sm text-muted-foreground">© 2025 Todos os direitos reservados</div>
          </div>
        </div>
      </div>
    </footer>
  )
}
