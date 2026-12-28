import type { Metadata } from "next"
import StoreLayout from "@/components/layout/StoreLayout"
import SomosClient from "@/components/store/SomosClient"

export const metadata: Metadata = {
  title: "Somos | Café Amelatte",
  description:
    "Conoce la historia de Café Amelatte: tradición familiar desde 2008 en Anserma, Caldas, y café 100 % Arábigo tipo exportación.",
}

export default function SomosPage() {
  return (
    <StoreLayout>
      <SomosClient />
    </StoreLayout>
  )
}
