"use client"

import { useState, useMemo } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Eye, ChevronLeft, ChevronRight, Search } from "lucide-react"
import suratData from "@/data/surat-data.json"

const ITEMS_PER_PAGE = 8

export function SuratTable() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return suratData
    return suratData.filter((item) =>
      item.perihal.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [searchQuery])

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE)

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    return filteredData.slice(startIndex, endIndex)
  }, [currentPage, filteredData])

  const handleSearch = () => {
    setCurrentPage(1)
  }

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  const handleViewFile = (url) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          Data Surat ({filteredData.length} total)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-6">
          <Input
            placeholder="Cari berdasarkan perihal..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch()
              }
            }}
          />
          <Button onClick={handleSearch} className="inline-flex items-center gap-2">
            <Search className="h-4 w-4" />
            Cari
          </Button>
        </div>

        <div className="rounded-md border w-full">
  <div className="max-h-[500px] overflow-y-auto"> {/* Fix tinggi */}
    <Table className="w-full table-fixed"> {/* Fix lebar */}
  <TableHeader>
    <TableRow className="h-[56px]"> {/* Tinggi header fix */}
      <TableHead className="font-semibold w-1/2">Perihal</TableHead>
      <TableHead className="font-semibold w-1/4">Tanggal Surat</TableHead>
      <TableHead className="font-semibold text-center w-1/4">File Surat</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {currentData.map((item, index) => (
      <TableRow 
        key={index} 
        className="hover:bg-muted/50 h-[56px]" // <-- tinggi fix 2 baris
      >
        <TableCell className="font-medium max-w-md align-top">
          <div
            className="line-clamp-2 whitespace-normal break-words"
            title={item.perihal}
          >
            {item.perihal}
          </div>
        </TableCell>
        <TableCell className="whitespace-nowrap align-top">
          {item.tanggal_surat}
        </TableCell>
        <TableCell className="text-center align-top">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleViewFile(item.file_download)}
            className="inline-flex items-center gap-2"
          >
            <Eye className="h-4 w-4" />
            Lihat
          </Button>
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>

  </div>
</div>


        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Menampilkan {filteredData.length > 0 ? (currentPage - 1) * ITEMS_PER_PAGE + 1 : 0} -{" "}
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} dari {filteredData.length} data
            {searchQuery && ` (difilter dari ${suratData.length} total)`}
          </div>

          {filteredData.length > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handlePreviousPage}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
                Sebelumnya
              </Button>

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(
                    (page) =>
                      page >= currentPage - 5 && page <= currentPage + 5
                  )
                  .map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 bg-transparent"
              >
                Selanjutnya
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
