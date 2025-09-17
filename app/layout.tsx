import "@app/root.scss"
import { Metadata } from "next"
import { ReactNode } from "react"

export default function ({ children }: Readonly<{ children: ReactNode }>) {
  const meta: Metadata = {
    title: "供销网络",
    description: "Cooperatives Network",
  }

  return (
    <html>
      <head>
        <title>{meta.title?.toString()}</title>
        <meta name="description" content={meta.description?.toString()} />
      </head>
      <body>{children}</body>
    </html>
  )
}
