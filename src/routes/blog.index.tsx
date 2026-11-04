import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";
import { breadcrumbLd, seo } from "@/lib/seo";
import { PageHeader, Section } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/Sections";

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[(m ?? 1) - 1]} ${y}`;
}

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...seo({
      title: "Ayurveda Health Blog | BBETTER Ayurveda Hyderabad",
      description:
        "Educational articles on Ayurveda, Panchakarma, Abhyanga, Shirodhara, digestion and preparing for your consultation, from BBETTER Ayurveda, Hyderabad.",
      path: "/blog",
    }),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: "Health Blog", path: "/blog" }])],
  }),
  component: BlogIndex,
});


function BlogIndex() {
  const featured = BLOG_POSTS[0]!;
  const rest = BLOG_POSTS.slice(1);
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", to: "/" }, { label: "Health Blog" }]}
        eyebrow="Health Blog"
        title="Understanding Ayurveda"
        intro="Educational articles for patients. This content is general information, not personal medical advice."
      />
      <Section>
        <Link
          to="/blog/$slug"
          params={{ slug: featured.slug }}
          className="group grid overflow-hidden rounded-[2rem] bg-card shadow-card md:grid-cols-2"
        >
          <img src={featured.image} alt={featured.imageAlt} loading="lazy" className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="eyebrow">{featured.category}</p>
            <h2 className="mt-4 text-3xl md:text-4xl">{featured.title}</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Read article <ArrowRight className="size-4" aria-hidden />
            </span>
          </div>
        </Link>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow hover:shadow-card">
              <img src={p.image} alt={p.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <p className="eyebrow text-[0.62rem]">{p.category}</p>
                <h3 className="mt-3 text-2xl leading-snug group-hover:text-primary">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.excerpt}</p>
                <p className="mt-auto pt-5 text-xs text-muted-foreground">
                  {formatDate(p.publishedAt)} · {p.readMinutes} min read
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
