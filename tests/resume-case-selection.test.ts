import { describe, expect, it } from "vitest";
import { caseStudies, getResumeCaseStudies } from "@/data/cases";
import type { CaseStudy } from "@/data/types";

function studyWithPeriod(slug: string, period: string): CaseStudy {
  return { ...caseStudies[0], slug, period };
}

describe("resume case selection", () => {
  it("keeps the 6 most recent case studies in home order", () => {
    expect(getResumeCaseStudies().map((study) => study.slug)).toEqual([
      "regras-negocio-testaveis-sistema-legado",
      "motor-socioeconomico-auxilios",
      "apis-rest-sistema-academico",
      "verificacao-digital-diplomas-documentos",
      "acervo-marc21-biblioteca-catalogacao",
      "sustentacao-multi-institucional-regras-criticas",
    ]);
  });

  it("ranks by final year, then initial year, breaking ties by list order", () => {
    const studies = [
      studyWithPeriod("a", "2023–2024"),
      studyWithPeriod("b", "2026"),
      studyWithPeriod("c", "2023–2026"),
      studyWithPeriod("d", "2024–2026"),
      studyWithPeriod("e", "2023–2024"),
    ];

    expect(getResumeCaseStudies(2, studies).map((study) => study.slug)).toEqual(
      ["b", "d"],
    );
    expect(getResumeCaseStudies(4, studies).map((study) => study.slug)).toEqual(
      ["a", "b", "c", "d"],
    );
  });
});
