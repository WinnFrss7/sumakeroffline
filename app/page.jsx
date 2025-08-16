import { SuratTable } from "@/components/surat-table"

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Sumaker backup</h1>
        <p className="text-muted-foreground">Sumaker backup untuk kanim bjm</p>
      </div>
      <SuratTable />
      <div>
        <span>Powered by<a href="https://github.com/WinnFrss7" className="text-blue-500"> @lockbot</a></span>
      </div>
    </div>
  )
}
