import { useRef } from "react";
import { Link } from "react-router";
import { ProjectCover } from "~/components/ProjectCover";
import { moreProjects } from "~/content/projects";
import { gsap, prefersReducedMotion, useGSAP } from "~/lib/gsap";
import { useIntro } from "~/lib/intro";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Cases fora do Power BI (SQL, Python, engenharia de dados, machine learning).
 * Ficam depois do carrossel de BI, em cards menores, para complementar o perfil
 * sem disputar o destaque dos dashboards.
 */
export function MoreProjects() {
  const root = useRef<HTMLElement>(null);
  const { ready } = useIntro();

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.from(q("[data-head]"), {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(q("[data-more]"), {
        y: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });
    },
    { dependencies: [ready], scope: root },
  );

  if (moreProjects.length === 0) return null;

  return (
    <section
      id="alem-do-bi"
      ref={root}
      aria-labelledby="alem-do-bi-titulo"
      className="relative border-t border-line bg-abyss px-4 py-16 md:px-10 md:py-28"
    >
      <div className="grid gap-6 md:grid-cols-12 md:gap-10">
        <p data-head className="label-mono md:col-span-3 md:pt-3">
          <span className="text-signal-text">03.1</span> — Além do BI
        </p>
        <div className="md:col-span-9">
          <h2
            id="alem-do-bi-titulo"
            data-head
            className="text-[length:clamp(32px,4.4vw,64px)] leading-[0.95] font-extrabold tracking-[-0.03em] text-white [font-stretch:115%]"
          >
            SQL, Python <span className="accent-serif font-normal text-sky">e modelos</span>
          </h2>
          <p data-head className="mt-5 max-w-[60ch] text-fog">
            Cases com dados públicos e código aberto: pipelines, estimativas com incerteza e auditoria de modelos.
          </p>
        </div>
      </div>

      <ol className="mt-12 grid gap-12 md:mt-16 md:grid-cols-2 md:gap-x-8 md:gap-y-16 xl:grid-cols-3">
        {moreProjects.map((p, i) => (
          <li key={p.slug} data-more>
            <Link to={`/projetos/${p.slug}`} viewTransition className="group block focus-visible:outline-offset-8">
              <div className="relative aspect-[16/10] overflow-hidden border border-line">
                <ProjectCover
                  project={p}
                  transitionName={`cover-${p.slug}`}
                  sizes="(min-width: 1280px) 30vw, (min-width: 768px) 46vw, 92vw"
                  className="size-full transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.03]"
                  imgClassName="transition-[filter] duration-700 md:[filter:grayscale(0.6)_brightness(0.85)] md:group-hover:[filter:none] md:group-focus-visible:[filter:none]"
                />
                {p.format && (
                  <span className="label-mono absolute top-3 left-3 rounded-full bg-abyss/80 px-3 py-1.5 text-ice backdrop-blur">
                    {p.format}
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-baseline gap-4">
                <span className="label-mono text-signal-text">{pad(i + 1)}</span>
                <span className="label-mono truncate">{p.category}</span>
              </div>
              <h3 className="mt-2 text-[length:clamp(22px,1.9vw,28px)] leading-tight font-bold tracking-[-0.02em] text-white [font-stretch:110%]">
                <span className="link-draw">{p.title}</span>
              </h3>
              <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-fog">{p.teaser}</p>
              <p className="label-mono mt-3 text-ice/80">{p.tools.join(" · ")}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
