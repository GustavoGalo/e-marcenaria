"use client"

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useCart } from "@/contexts/cart-context"
import { materials, calculatePrice } from "@/lib/products"
import type { Product } from "@/lib/products"
import { ShoppingCart, CreditCard, Check } from "lucide-react"

interface ProductCustomizerProps {
  product: Product
}

export function ProductCustomizer({ product }: ProductCustomizerProps) {
  const router = useRouter()
  const { addItem } = useCart()

  const [width, setWidth] = useState(
    Math.round((product.minWidth + product.maxWidth) / 2)
  )
  const [height, setHeight] = useState(
    Math.round((product.minHeight + product.maxHeight) / 2)
  )
  const [depth, setDepth] = useState(
    Math.round((product.minDepth + product.maxDepth) / 2)
  )
  const [selectedMaterial, setSelectedMaterial] = useState(materials[0])
  const [added, setAdded] = useState(false)

  const price = calculatePrice(
    product.basePrice,
    width,
    height,
    depth,
    selectedMaterial.priceMultiplier
  )

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      width,
      height,
      depth,
      material: selectedMaterial.id,
      materialName: selectedMaterial.name,
      price,
      quantity: 1,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      width,
      height,
      depth,
      material: selectedMaterial.id,
      materialName: selectedMaterial.name,
      price,
      quantity: 1,
    })
    router.push("/carrinho")
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="space-y-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Resumo da Configuração</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Largura:</span>
                <span className="ml-2 font-medium">{width} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Altura:</span>
                <span className="ml-2 font-medium">{height} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Profundidade:</span>
                <span className="ml-2 font-medium">{depth} cm</span>
              </div>
              <div>
                <span className="text-muted-foreground">Material:</span>
                <span className="ml-2 font-medium">
                  {selectedMaterial.name}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <div>
          <span className="text-sm font-medium tracking-wider text-primary uppercase">
            {product.category}
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-foreground md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-muted-foreground">{product.description}</p>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">1. Defina as Medidas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Largura</Label>
                <span className="text-sm font-medium text-foreground">
                  {width} cm
                </span>
              </div>
              <Slider
                value={[width]}
                onValueChange={(v) => setWidth(v[0])}
                min={product.minWidth}
                max={product.maxWidth}
                step={1}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{product.minWidth} cm</span>
                <span>{product.maxWidth} cm</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Altura</Label>
                <span className="text-sm font-medium text-foreground">
                  {height} cm
                </span>
              </div>
              <Slider
                value={[height]}
                onValueChange={(v) => setHeight(v[0])}
                min={product.minHeight}
                max={product.maxHeight}
                step={1}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{product.minHeight} cm</span>
                <span>{product.maxHeight} cm</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Profundidade</Label>
                <span className="text-sm font-medium text-foreground">
                  {depth} cm
                </span>
              </div>
              <Slider
                value={[depth]}
                onValueChange={(v) => setDepth(v[0])}
                min={product.minDepth}
                max={product.maxDepth}
                step={1}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>{product.minDepth} cm</span>
                <span>{product.maxDepth} cm</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">2. Escolha o Material</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-3">
              {materials.map((material) => (
                <button
                  key={material.id}
                  onClick={() => setSelectedMaterial(material)}
                  className={`relative rounded-lg border-2 p-3 transition-all ${
                    selectedMaterial.id === material.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div
                    className="mb-2 aspect-square w-full rounded-md"
                    style={{ backgroundColor: material.color }}
                  />
                  <span className="block text-center text-xs font-medium text-foreground">
                    {material.name}
                  </span>
                  {material.priceMultiplier !== 1 && (
                    <span className="block text-center text-xs text-muted-foreground">
                      {material.priceMultiplier > 1 ? "+" : ""}
                      {Math.round((material.priceMultiplier - 1) * 100)}%
                    </span>
                  )}
                  {selectedMaterial.id === material.id && (
                    <div className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary">
                      <Check className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="pt-6">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-lg text-foreground">Preço Total:</span>
              <span className="font-serif text-3xl font-bold text-foreground">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(price)}
              </span>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleAddToCart}
                variant="outline"
                className="flex-1 gap-2"
                disabled={added}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" />
                    Adicionado!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Adicionar ao Carrinho
                  </>
                )}
              </Button>
              <Button onClick={handleBuyNow} className="flex-1 gap-2">
                <CreditCard className="h-4 w-4" />
                Comprar Agora
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
