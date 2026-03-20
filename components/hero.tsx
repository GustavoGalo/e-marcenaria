import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Ruler, Palette, Truck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-card">
      <div className="inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(196,167,125,0.1),transparent_50%)]" />
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl leading-tight font-bold text-balance text-foreground md:text-5xl lg:text-6xl">
            Móveis Planejados Sob Medida para Sua Casa
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground md:text-xl">
            Transforme seus espaços com móveis exclusivos. Você define as
            medidas e o acabamento, nós criamos a peça perfeita para você.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/catalogo">
              <Button size="lg" className="w-full gap-2 sm:w-auto">
                Ver Catálogo
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/como-funciona">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Como Funciona
              </Button>
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Ruler className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">
                  Medidas Personalizadas
                </h3>
                <p className="text-sm text-muted-foreground">
                  Defina largura, altura e profundidade
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Palette className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">
                  Escolha o Acabamento
                </h3>
                <p className="text-sm text-muted-foreground">
                  Diversos materiais e texturas
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">
                  Entrega e Montagem
                </h3>
                <p className="text-sm text-muted-foreground">
                  Instalação inclusa no preço
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
