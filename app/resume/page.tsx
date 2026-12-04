import Link from "next/link";
import Image from "next/image";
import { IconDownload } from "@/components/Icons";

const resumeFile = "/Saviour%27s%20%20new%20CV.pdf";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#F1EFE8] text-[#171717]">
      <header className="sticky top-0 z-40 border-b border-[#171717]/15 bg-[#F1EFE8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" className="font-mono text-xs text-[#66645D] transition-colors hover:text-[#171717]">
            ← Back to portfolio
          </Link>
          <a
            href={resumeFile}
            download="Saviour_Bassey_CV.pdf"
            className="inline-flex items-center gap-2 rounded-md bg-[#171717] px-3.5 py-2 text-xs font-semibold text-[#F1EFE8] transition-colors hover:bg-[#D92D27]"
          >
            <IconDownload className="h-3.5 w-3.5" />
            Download CV
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D92D27]">Curriculum vitae</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">Saviour Bassey</h1>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-[#66645D] sm:block">PDF preview</span>
        </div>

        <div className="space-y-6 p-2 sm:p-5">
          {[1, 2].map((page) => (
            <div key={page} className="mx-auto max-w-[53rem] overflow-hidden bg-white shadow-[0_12px_28px_rgba(23,23,23,0.16)]">
              <Image
                src={`/resume-preview/saviour-cv-${page}.png`}
                alt={`Saviour Bassey CV, page ${page}`}
                width={1530}
                height={1980}
                className="h-auto w-full"
                priority={page === 1}
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
