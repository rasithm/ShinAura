import {
  useEffect,
  useId,
  useRef,
  type ComponentProps,
  type ReactNode,
} from 'react';
export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ComponentProps<'button'> & { variant?: 'primary' | 'secondary' }) {
  return (
    <button
      type="button"
      {...props}
      className={'btn-' + variant + ' ' + className}
    />
  );
}
export function Chip({
  active = false,
  ...props
}: ComponentProps<'button'> & { active?: boolean }) {
  return (
    <button type="button" aria-pressed={active} className="chip" {...props} />
  );
}
export function Card(props: ComponentProps<'article'>) {
  return <article {...props} className={'card ' + (props.className || '')} />;
}
export function Input(props: ComponentProps<'input'>) {
  return <input {...props} className={'field ' + (props.className || '')} />;
}
export function Select(props: ComponentProps<'select'>) {
  return <select {...props} className={'field ' + (props.className || '')} />;
}
export function Textarea(props: ComponentProps<'textarea'>) {
  return <textarea {...props} className={'field ' + (props.className || '')} />;
}
export function Toggle(props: ComponentProps<'input'>) {
  return (
    <input {...props} type="checkbox" role="switch" className="accent-maroon" />
  );
}
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-pill bg-cream px-3 py-1 text-xs text-ink">
      {children}
    </span>
  );
}
export function Toast({
  message,
  onDismiss,
}: {
  message: string;
  onDismiss: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 4000);
    return () => clearTimeout(t);
  }, [message, onDismiss]);
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-card bg-ink px-6 py-3 text-white"
    >
      {message}
    </div>
  );
}
export function Skeleton() {
  return (
    <div
      aria-hidden
      className="aspect-[4/5] animate-pulse rounded-card bg-cream motion-reduce:animate-none"
    />
  );
}
export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-card bg-cream p-8 text-center">{children}</div>
  );
}
export function ErrorState({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="p-6">
      Unable to load this section.{' '}
      <Button variant="secondary" onClick={retry}>
        Try again
      </Button>
    </div>
  );
}
export function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog?.showModal();
    return () => { dialog?.close(); if (opener instanceof HTMLElement && opener.isConnected) opener.focus(); };
  }, []);
  return (
    <dialog ref={ref} aria-labelledby={id} onCancel={onClose} className="modal">
      <div className="flex items-center justify-between gap-4">
        <h2 id={id}>{title}</h2>
        <button aria-label="Close" onClick={onClose}>
          Close
        </button>
      </div>
      {children}
    </dialog>
  );
}
