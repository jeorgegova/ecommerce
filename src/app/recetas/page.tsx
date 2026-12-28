import type { Metadata } from "next"
import StoreLayout from "@/components/layout/StoreLayout"
import RecetasClient from "@/components/store/RecetasClient"

export const metadata: Metadata = {
  title: "Recetas de Café | Amelatte",
  description:
    "Prepara espresso, capuchino, latte, mocaccino, macchiato y latte frío paso a paso con café Amelatte.",
}

export default function RecetasPage() {
  return (
    <StoreLayout>
      <RecetasClient />
    </StoreLayout>
  )
}
