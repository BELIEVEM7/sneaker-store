import { Star } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion"

export default function ProductAccordions() {
  return (
    <Accordion className="border-y">
      <AccordionItem value="fit">
        <AccordionTrigger className="text-base font-medium">Size & Fit</AccordionTrigger>
        <AccordionContent>
          <p>Fit information is coming soon. If you're between sizes, we recommend sizing up.</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="delivery">
        <AccordionTrigger className="text-base font-medium">Delivery & Returns</AccordionTrigger>
        <AccordionContent>
          <p>Every pair is authenticated, boxed and shipped within 24 hours.</p>
          <p>Free shipping on qualifying orders. Free returns within 30 days.</p>
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="reviews">
        <AccordionTrigger className="text-base font-medium">
          Reviews (0)
          <span className="ml-auto mr-2 flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 text-black/30" />
            ))}
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <p>No reviews yet.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}