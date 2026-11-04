import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BLOG_POSTS, getPost } from "@/data/blog";
import { getTherapy } from "@/data/therapies";
import { SITE } from "@/config/site";
import { breadcrumbLd, jsonLd, seo } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Breadcrumbs, MedicalNote, Section } from "@/components/site/Blocks";
import { CallLink } from "@/components/site/ContactLinks";

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[(m ?? 1) - 1]} ${y}`;
}

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article not found | BBETTER Ayurveda" }, { name: "robots", content: "noindex" }] };
    const p = loaderData.post;
    return {
      ...seo({ title: `${p.title} | BBETTER Ayurveda Blog`, description: p.excerpt, path: `/blog/${p.slug}`, type: "article" }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: p.excerpt,
          datePublished: p.publishedAt,
          author: { "@type": "Organization", name: SITE.name },
          publisher: { "@type": "Organization", name: SITE.name },
          ...(p.medicalReviewer ? { reviewedBy: { "@type": "Person", name: p.medicalReviewer } } : {}),
        }),
        breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Health Blog", path: "/blog" },
          { name: p.title, path: `/blog/${p.slug}` },
        ]),
      ],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { post: p } = Route.useLoaderData();
  const related = BLOG_POSTS.filter((x) => x.slug !== p.slug && (x.category === p.category || !x.relatedTherapy)).slice(0, 3);
  const therapy = p.relatedTherapy ? getTherapy(p.relatedTherapy) : undefined;

  return (
    <>
      <article>
        <header className="bg-texture">
          <div className="container-page max-w-4xl py-12 md:py-16">
            <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Health Blog", to: "/blog" }, { label: p.title }]} />
            <p className="eyebrow mt-10">{p.category}</p>
            <h1 className="mt-4 text-4xl leading-tight md:text-6xl">{p.title}</h1>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted-foreground">
              <span>By {p.author}</span>
              <span>Medical reviewer: {p.medicalReviewer ?? "Pending review by a BBETTER Ayurveda doctor"}</span>
              <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>
              <span>{p.readMinutes} min read</span>
            </div>
          </div>
          <div className="container-page max-w-5xl">
            <img src={p.image} alt={p.imageAlt} className="aspect-[16/8] w-full rounded-[2rem] object-cover shadow-card" />
          </div>
        </header>

        <div className="container-page max-w-3xl py-14">
          <p className="text-xl leading-relaxed text-foreground/90">{p.excerpt}</p>
          <div className="prose-clinic">
            {p.blocks.map((b, i) => (
              <section key={i}>
                {b.heading && <h2>{b.heading}</h2>}
                {b.paragraphs?.map((t) => <p key={t}>{t}</p>)}
                {b.list && (
                  <ul>
                    {b.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
          {therapy && (
            <p className="mt-8 text-sm">
              Learn more:{" "}
              <Link to="/therapies/$slug" params={{ slug: therapy.slug }} className="font-semibold text-primary hover:underline">
                {therapy.name} at BBETTER Ayurveda
              </Link>
            </p>
          )}
          <MedicalNote className="mt-10" />

          <div className="mt-10 rounded-3xl bg-forest p-8 text-center md:p-10">
            <h2 className="text-3xl text-primary-foreground">Have a question about your health?</h2>
            <p className="mt-3 text-primary-foreground/80">Speak with one of our MD Ayurveda doctors.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="gold">
                <Link to="/book-appointment">Book Appointment</Link>
              </Button>
              <CallLink location="blog_cta" variant="outline-light" />
            </div>
          </div>
        </div>
      </article>

      <Section className="bg-surface pt-16 md:pt-20">
        <h2 className="mb-8 text-3xl">Related articles</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.slug} to="/blog/$slug" params={{ slug: r.slug }} className="group overflow-hidden rounded-3xl bg-card shadow-soft hover:shadow-card">
              <img src={r.image} alt={r.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <p className="eyebrow text-[0.62rem]">{r.category}</p>
                <h3 className="mt-2 text-xl group-hover:text-primary">{r.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
