import { ArrowUpDown, SlidersHorizontal } from "lucide-react"
import { Button } from "../components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet"

export type SortKey = "popular" | "price-asc" | "price-desc" | "name"

const sortLabels: Record<SortKey, string> = {
  popular: "Most popular",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  name: "Name: A to Z",
}

interface SortFilterBarProps {
  sort: SortKey
  onSortChange: (s: SortKey) => void
  brands: string[]
  selectedBrands: string[]
  onToggleBrand: (b: string) => void
  onClearBrands: () => void
}

function LabelWithIcon({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <span className="flex items-center gap-2 text-sm font-medium">
      {label}
      <span className="grid size-9 place-items-center rounded-lg border border-black/15">
        {children}
      </span>
    </span>
  )
}

export default function SortFilterBar({
  sort,
  onSortChange,
  brands,
  selectedBrands,
  onToggleBrand,
  onClearBrands,
}: SortFilterBarProps) {
  return (
    <div className="flex items-center justify-between">
      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-red-600">
          <LabelWithIcon label="Sort by">
            <ArrowUpDown className="size-4" />
          </LabelWithIcon>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuRadioGroup value={sort} onValueChange={(v) => onSortChange(v as SortKey)}>
            {(Object.keys(sortLabels) as SortKey[]).map((k) => (
              <DropdownMenuRadioItem key={k} value={k}>
                {sortLabels[k]}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <Sheet>
        <SheetTrigger className="rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-red-600">
          <LabelWithIcon label={selectedBrands.length ? `Filter (${selectedBrands.length})` : "Filter"}>
            <SlidersHorizontal className="size-4" />
          </LabelWithIcon>
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-3xl bg-white">
          <SheetHeader>
            <SheetTitle>Filter by brand</SheetTitle>
          </SheetHeader>
          <div className="flex flex-wrap gap-2 px-4">
            {brands.map((b) => {
              const on = selectedBrands.includes(b)
              return (
                <button
                  key={b}
                  onClick={() => onToggleBrand(b)}
                  aria-pressed={on}
                  className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                    on ? "border-black bg-black text-white" : "border-black/15 text-black"
                  }`}
                >
                  {b}
                </button>
              )
            })}
          </div>
          <div className="flex gap-2 p-4">
            <Button variant="outline" className="h-11 flex-1 rounded-lg" onClick={onClearBrands}>
              Clear
            </Button>
            <SheetClose asChild>
              <Button className="h-11 flex-1 rounded-lg">Show results</Button>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}