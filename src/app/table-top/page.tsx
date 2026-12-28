import type { Metadata } from "next"
import StoreLayout from "@/components/layout/StoreLayout"
import TableTopClient from "@/components/store/TableTopClient"

export const metadata: Metadata = {
  title: "Table Top para oficinas | Amelatte",
  description:
    "Lleva una experiencia de café espresso a tu oficina con nuestras soluciones Table Top.",
}

export default function TableTopPage() {
  return (
    <StoreLayout>
      <TableTopClient />
    </StoreLayout>
  )
}
