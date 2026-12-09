import Link from "next/link";
import { Wrench } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <span className="grid size-16 place-items-center rounded-2xl bg-accent text-ink">
        <Wrench size={30} aria-hidden="true" />
      </span>
      <p className="mt-8 text-sm font-bold tracking-[0.2em] text-muted uppercase">404</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-balance text-ink md:text-4xl">
        Aradığınız parça bu rafta yok
      </h1>
      <p className="mt-4 max-w-md leading-7 text-muted">
        Sayfa taşınmış ya da adres yanlış yazılmış olabilir. Ana sayfaya dönebilir ya da
        aradığınızı bize doğrudan sorabilirsiniz.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/" variant="primary">
          Ana Sayfa
        </Button>
        <Button href="/kategoriler" variant="outline">
          Kategoriler
        </Button>
        <Button href="/parca-sor" variant="accent">
          Parça Sor
        </Button>
      </div>
      <p className="mt-8 text-sm text-muted">
        Fikriniz mi var?{" "}
        <Link href="/iletisim" className="font-semibold text-navy hover:underline">
          İletişim sayfası
        </Link>
      </p>
    </div>
  );
}
