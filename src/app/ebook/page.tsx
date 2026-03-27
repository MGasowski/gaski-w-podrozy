import type { Metadata } from 'next'
import Link from 'next/link'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Ebook — Gąski w podróży',
  description:
    'Nasz pierwszy ebook podróżniczy już wkrótce. Zapisz się, by otrzymać go jako pierwsza.',
  openGraph: {
    title: 'Ebook — Gąski w podróży',
    description:
      'Nasz pierwszy ebook podróżniczy już wkrótce. Zapisz się, by otrzymać go jako pierwsza.',
  },
}

export default function EbookPage() {
  return (
    <main className="min-h-[100dvh] flex flex-col justify-center bg-[var(--color-cream,#faf8f3)]">
      <Container>
        <div className="max-w-2xl py-24 md:py-32">
          <p
            className="text-xs uppercase tracking-widest text-stone-500 mb-6"
            style={{ fontFamily: 'var(--font-lora), serif' }}
          >
            Wkrótce
          </p>
          <h1
            className="text-5xl md:text-7xl leading-tight text-stone-900 mb-8"
            style={{ fontFamily: 'var(--font-playfair), serif' }}
          >
            Ebook
            <br />
            w podróży
          </h1>
          <p
            className="text-lg md:text-xl text-stone-600 leading-relaxed mb-12 max-w-prose"
            style={{ fontFamily: 'var(--font-lora), serif' }}
          >
            Zbieramy nasze ulubione trasy, wskazówki i miejsca w pierwszym
            ebooку od Gąski w podróży. Zapisz się, by dowiedzieć się jako
            pierwszy, gdy będzie gotowy.
          </p>
          <Link href="#">
            <Button variant="ghost">Zapisz się na listę</Button>
          </Link>
        </div>
      </Container>
    </main>
  )
}
