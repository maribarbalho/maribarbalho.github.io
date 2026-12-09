import { useState } from "react";
import { ProjectCover } from "~/components/ProjectCover";
import type { Project } from "~/content/projects";

type Props = { project: Project & { embed: string }; className?: string };

/**
 * Capa do case com o relatório do Power BI incorporado sob demanda.
 * O iframe só carrega depois do clique (fachada): a página continua leve
 * e o visitante decide quando abrir o painel interativo.
 */
export function DashboardEmbed({ project, className = "" }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <ProjectCover
        project={project}
        priority
        sizes="(min-width: 768px) 92vw, 100vw"
        transitionName={`cover-${project.slug}`}
        className="size-full"
        imgClassName={open ? "opacity-0" : ""}
      />

      {open ? (
        <iframe
          title={`${project.title}: dashboard interativo`}
          src={project.embed}
          allowFullScreen
          className="absolute inset-0 size-full border-0 bg-navy-2"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-abyss/85 via-abyss/40 to-abyss/10">
          <button
            type="button"
            data-gc-event={`dashboard-${project.slug}`}
            onClick={() => setOpen(true)}
            className="group inline-flex items-center gap-3 rounded-full bg-white px-5 py-3 font-semibold text-abyss shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] transition-colors duration-300 hover:bg-ice focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal md:px-7 md:py-4 md:text-lg"
          >
            <span
              aria-hidden="true"
              className="grid size-7 place-items-center rounded-full bg-signal text-xs text-white transition-transform duration-300 group-hover:scale-110 md:size-8"
            >
              ▶
            </span>
            <span>
              Explorar dashboard<span className="hidden sm:inline"> interativo</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
