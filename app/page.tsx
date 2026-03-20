import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/products"
import { CheckCircle } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />

      <section id="produtos" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Nossos Móveis
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Explore nosso catálogo de móveis planejados. Cada peça pode ser
              personalizada de acordo com suas necessidades.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-card py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Como Funciona
              </h2>
              <p className="mt-4 text-muted-foreground">
                Criar o móvel perfeito para sua casa é simples e rápido. Siga
                nosso processo intuitivo e receba sua peça sob medida.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Escolha o Móvel
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Navegue pelo catálogo e selecione o tipo de móvel que
                      deseja.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Defina as Medidas
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Informe largura, altura e profundidade conforme seu
                      espaço.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Escolha o Material
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Selecione entre nossos acabamentos premium de alta
                      qualidade.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Finalize a Compra
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Adicione ao carrinho e finalize com entrega e montagem
                      inclusas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-muted p-8">
              <h3 className="mb-6 font-serif text-2xl font-semibold text-foreground">
                Por que nos escolher?
              </h3>
              <ul className="space-y-4">
                {[
                  "Móveis 100% personalizados",
                  "Materiais de alta qualidade",
                  "Garantia de 5 anos",
                  "Entrega e montagem inclusas",
                  "Atendimento personalizado",
                  "Preço justo e transparente",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer id="contato" className="bg-foreground py-12 text-background">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-serif text-xl font-bold">Movelaria</h3>
              <p className="text-sm text-background/70">
                Móveis planejados sob medida com design exclusivo e qualidade
                premium.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Contato</h4>
              <div className="space-y-2 text-sm text-background/70">
                <p>contato@movelaria.com.br</p>
                <p>(11) 99999-9999</p>
                <p>São Paulo, SP</p>
              </div>
            </div>
            <div>
              <h4 className="mb-4 font-semibold">Horário de Atendimento</h4>
              <div className="space-y-2 text-sm text-background/70">
                <p>Segunda a Sexta: 9h às 18h</p>
                <p>Sábado: 9h às 13h</p>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-background/20 pt-8 text-center text-sm text-background/50">
            <p>2026 Movelaria. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
