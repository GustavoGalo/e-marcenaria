import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import {
  Ruler,
  Palette,
  ShoppingCart,
  Truck,
  Wrench,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  Headphones,
} from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Ruler,
    title: "Escolha o Móvel e Defina as Medidas",
    description:
      "Navegue pelo nosso catálogo e selecione o móvel desejado. Em seguida, informe as medidas exatas de largura, altura e profundidade que você precisa para o seu espaço.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Selecione o Material e Acabamento",
    description:
      "Escolha entre nossa variedade de materiais e texturas: Carvalho Natural, Nogueira, MDF Branco, Cinza Urbano, Freijó e Preto Fosco. Cada opção tem características únicas.",
  },
  {
    number: "03",
    icon: ShoppingCart,
    title: "Adicione ao Carrinho",
    description:
      "Confira o preço calculado automaticamente com base nas suas especificações. Adicione ao carrinho e continue comprando ou finalize o pedido.",
  },
  {
    number: "04",
    icon: Clock,
    title: "Produção Sob Medida",
    description:
      "Após a confirmação do pagamento, iniciamos a produção do seu móvel. O prazo médio de fabricação é de 15 a 25 dias úteis, dependendo da complexidade.",
  },
  {
    number: "05",
    icon: Truck,
    title: "Entrega e Montagem",
    description:
      "Entregamos o móvel no endereço informado. Nossa equipe especializada realiza a montagem completa, garantindo que tudo fique perfeito no seu ambiente.",
  },
]

const benefits = [
  {
    icon: CheckCircle,
    title: "Qualidade Premium",
    description:
      "Utilizamos apenas materiais de alta qualidade e acabamento impecável em todas as peças.",
  },
  {
    icon: Shield,
    title: "Garantia de 5 Anos",
    description:
      "Todos os nossos móveis possuem garantia contra defeitos de fabricação por 5 anos.",
  },
  {
    icon: Headphones,
    title: "Suporte Especializado",
    description:
      "Nossa equipe está disponível para ajudar em todas as etapas do seu pedido.",
  },
  {
    icon: Wrench,
    title: "Montagem Inclusa",
    description:
      "O valor do frete inclui a montagem profissional do móvel no local de entrega.",
  },
]

const faqs = [
  {
    question: "Qual o prazo de entrega?",
    answer:
      "O prazo médio de produção e entrega é de 15 a 25 dias úteis após a confirmação do pagamento. Para locais mais distantes, pode haver acréscimo de alguns dias.",
  },
  {
    question: "Posso alterar as medidas após o pedido?",
    answer:
      "Alterações são possíveis em até 24 horas após a confirmação do pedido. Após esse período, a produção já terá sido iniciada.",
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "Oferecemos garantia de 5 anos contra defeitos de fabricação. Casos de mau uso ou desgaste natural não são cobertos pela garantia.",
  },
  {
    question: "Vocês entregam em todo o Brasil?",
    answer:
      "Sim, entregamos em todo o território nacional. O valor do frete é calculado com base no CEP de destino e peso do móvel.",
  },
  {
    question: "Posso pagar parcelado?",
    answer:
      "Sim! Aceitamos cartão de crédito em até 12x sem juros, PIX com 5% de desconto, ou boleto bancário à vista.",
  },
]

export default function ComoFuncionaPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-16 md:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-serif text-3xl font-bold text-balance text-foreground md:text-4xl lg:text-5xl">
                Como Funciona
              </h1>
              <p className="mt-4 text-lg text-pretty text-muted-foreground">
                Criar o móvel perfeito para sua casa é simples. Siga os passos
                abaixo e tenha um móvel exclusivo, feito sob medida para você.
              </p>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="space-y-12">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                        <step.icon className="h-7 w-7 text-primary-foreground" />
                      </div>
                      {index < steps.length - 1 && (
                        <div className="mx-auto mt-4 h-16 w-0.5 bg-border" />
                      )}
                    </div>
                    <div className="pt-2">
                      <span className="text-sm font-medium text-primary">
                        Passo {step.number}
                      </span>
                      <h3 className="mt-1 text-xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="border-y border-border bg-card py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mb-12 text-center">
              <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                Por Que Escolher a Movelaria?
              </h2>
              <p className="mt-2 text-muted-foreground">
                Benefícios exclusivos para nossos clientes
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <Card key={benefit.title} className="border-border">
                  <CardContent className="pt-6">
                    <div className="w-fit rounded-lg bg-primary/10 p-3">
                      <benefit.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mt-4 font-semibold text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl">
              <div className="mb-12 text-center">
                <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                  Perguntas Frequentes
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Tire suas dúvidas sobre nossos móveis planejados
                </p>
              </div>

              <div className="space-y-6">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="border-b border-border pb-6"
                  >
                    <h3 className="font-medium text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-muted-foreground">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-2xl font-bold text-primary-foreground md:text-3xl">
                Pronto para Criar Seu Móvel?
              </h2>
              <p className="mt-4 text-primary-foreground/80">
                Explore nosso catálogo e comece a personalizar o móvel ideal
                para sua casa.
              </p>
              <Link href="/catalogo">
                <Button size="lg" variant="secondary" className="mt-8 gap-2">
                  Ver Catálogo
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-sm text-muted-foreground">
            Movelaria - Móveis Planejados Sob Medida
          </p>
        </div>
      </footer>
    </div>
  )
}
