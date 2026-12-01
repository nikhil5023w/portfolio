import Button from "@/components/shared/Button";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-32 pb-24">
      <div className="container-x">
        <p className="eyebrow">Error 404</p>
        <h1 className="display-xl mt-6 max-w-4xl">
          This page has <span className="accent-serif text-accent">moved on.</span>
        </h1>
        <p className="lead mt-8 max-w-xl">
          The link may be old or mistyped. Here are some good places to continue.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/projects" variant="outline">View projects</Button>
          <Button href="/contact" variant="outline">Contact me</Button>
        </div>
      </div>
    </section>
  );
}
