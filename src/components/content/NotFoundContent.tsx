import { Button } from "@/components/ui/Button";

export function NotFoundContent() {
  return (
    <section className="shell flex min-h-[62vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-[6rem] leading-none tracking-[-0.04em] text-line-strong sm:text-[8rem]">
        404
      </p>
      <p className="eyebrow mt-3 text-muted">Off the rail</p>
      <h1 className="mt-4 max-w-xl font-display text-[2.4rem] leading-[1.02] sm:text-5xl">
        This page slipped out of the studio.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The link may be old, the piece may have sold out, or the page moved. The
        rest of the collection is still here.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/shop" arrow>
          Shop all pieces
        </Button>
        <Button href="/" variant="secondary">
          Back to home
        </Button>
      </div>
    </section>
  );
}
