import { Mail, MessageCircle, Send, X } from "lucide-react";
import { useState } from "react";

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating button */}
      <button
        type="button"
        data-ocid="contact.button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-green-glow hover:opacity-90 transition-all duration-300 hover:scale-110"
        aria-label="Contact us"
      >
        <MessageCircle className="w-6 h-6 text-primary-foreground" />
      </button>

      {/* Modal backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          aria-hidden="true"
        >
          {/* Dialog */}
          <dialog
            open
            data-ocid="contact.dialog"
            className="relative bg-card border border-border rounded-2xl p-6 w-full max-w-md shadow-card m-0"
            aria-label="Contact dialog"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Send className="w-4 h-4 text-primary" />
                </div>
                <h2 className="font-display font-bold text-xl text-foreground">
                  Contact Us
                </h2>
              </div>
              <button
                type="button"
                data-ocid="contact.close_button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
                aria-label="Close contact dialog"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Content */}
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Have questions, suggestions, or found an issue? We'd love to hear
              from you! Our team is here to help make your streaming experience
              better.
            </p>

            {/* Email box */}
            <div className="flex items-center gap-3 p-4 bg-secondary rounded-xl border border-border">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-0.5">
                  Email us at
                </p>
                <a
                  href="mailto:support@freemovieshub.com"
                  className="text-primary font-semibold text-sm hover:underline"
                >
                  support@freemovieshub.com
                </a>
              </div>
            </div>

            <p className="text-muted-foreground text-xs text-center mt-4">
              We typically respond within 24-48 hours.
            </p>
          </dialog>
        </div>
      )}
    </>
  );
}
