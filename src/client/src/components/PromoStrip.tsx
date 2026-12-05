import { useState } from 'react';
import { Sparkle, X } from 'lucide-react';
export default function PromoStrip() {
  const [shown, setShown] = useState(true);
  return shown ? (
    <aside className="relative flex min-h-8 items-center justify-center gap-2 bg-maroon px-10 py-2 text-center text-xs text-white">
      <Sparkle aria-hidden size={13} className="text-gold" />
      Custom-made jewellery, created just for you
      <button
        className="absolute inset-y-0 right-2 px-2"
        aria-label="Dismiss announcement"
        onClick={() => setShown(false)}
      >
        <X size={14} />
      </button>
    </aside>
  ) : null;
}
