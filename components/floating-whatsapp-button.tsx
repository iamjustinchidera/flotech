'use client'

import { MessageCircle } from "lucide-react"

export function FloatingWhatsAppButton() {
  return (
    <a
      href="https://wa.me/2349166409655"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden group-hover:inline text-sm font-medium max-w-xs">Order via WhatsApp</span>
    </a>
  )
}
