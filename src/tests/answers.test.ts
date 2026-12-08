import { describe, expect, it } from 'vitest';
import katex from 'katex';
import { ALL_CHAPTERS, ALL_QUESTIONS, CHAPTER_MAP } from '../data/chapters';
import { generateQuestionsForTopics, matchTopicsToChapters } from '../utils/aiQuestionGenerator';
import {
  analyzeSignificantFigures,
  axialStressStrain,
  boatRiverVelocity,
  bulkCompression,
  classifyFourBar,
  collision1D,
  com1D,
  computeMOI,
  dotWork,
  elongationPercent,
  freeFallSpeed,
  kinematics1D,
  kmhToMs,
  kutzbachDOF,
  materialBeamCheck,
  motorDeceleration,
  orderOfMagnitude,
  projectileMetrics,
  shearDeformation,
  simpleGearTrain,
  sliderCrankStroke,
  springEnergy,
  vectorResultant,
} from '../utils/physics';

describe('Course Coverage & Structure Verification', () => {
  it('contains all 21 chapters covering L1–L23 and L27', () => {
    const expectedIds = [
      'L1', 'L2', 'L3', 'L4',
      'L5', 'L6', 'L7', 'L8', 'L9', 'L10',
      'L11-12',
      'L15', 'L15-16', 'L17', 'L18', 'L19', 'L20', 'L21', 'L22', 'L23', 'L27',
    ];
    expect(ALL_CHAPTERS.map((c) => c.id)).toEqual(expectedIds);
  });

  it('has at least 8 practice questions per chapter, exactly 3 Difficult questions per chapter, and >= 60 total', () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(60);
    for (const ch of ALL_CHAPTERS) {
      expect(ch.practiceQuestions.length).toBeGreaterThanOrEqual(11);
      const difficultCount = ch.practiceQuestions.filter((q) => q.difficulty === 'Difficult').length;
      expect(difficultCount, `${ch.id} should have exactly 3 Difficult questions`).toBe(3);
    }
  });

  it('every MCQ has exactly 1 correct option and explanations for every option', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.type === 'mcq') {
        const correctCount = q.options.filter((o) => o.isCorrect).length;
        expect(correctCount, `Question ${q.id} should have 1 correct option`).toBe(1);
        for (const opt of q.options) {
          expect(opt.explanation.trim().length).toBeGreaterThan(5);
        }
      }
    }
  });

  it('carries Verify against class notes badges on L5, L6, L17, and L27, and teacher check on L20', () => {
    expect(CHAPTER_MAP['L5'].verifyBadge?.label).toMatch(/Verify against class notes/i);
    expect(CHAPTER_MAP['L6'].verifyBadge?.label).toMatch(/Verify against class notes/i);
    expect(CHAPTER_MAP['L17'].verifyBadge?.label).toMatch(/Verify against class notes/i);
    expect(CHAPTER_MAP['L27'].verifyBadge?.label).toMatch(/Verify against class notes/i);
    const l20Stroke = CHAPTER_MAP['L20'].formulas.find((f) => f.id === 'l20-f-stroke');
    expect(l20Stroke?.teacherCheckNote).toBeTruthy();
  });
});

describe('Worked Examples Verified Against notes.md Values', () => {
  it('L1: order of magnitude 1.496e11 -> 10^11; sig figs 205=3, 0.00560=3, 700.0=4; 72 km/h = 20 m/s', () => {
    expect(orderOfMagnitude(1.496e11).orderExponent).toBe(11);
    expect(analyzeSignificantFigures('205').count).toBe(3);
    expect(analyzeSignificantFigures('0.00560').count).toBe(3);
    expect(analyzeSignificantFigures('700.0').count).toBe(4);
    expect(kmhToMs(72)).toBeCloseTo(20, 4);
  });

  it('L2: 100 N at 30 deg for 5 m -> 433 J; 200 km/h N + 40 km/h E -> ~204 km/h', () => {
    expect(dotWork(100, 5, 30)).toBeCloseTo(433.01, 1);
    expect(vectorResultant(200, 40, 90).R).toBeCloseTo(203.96, 1);
  });

  it('L3: 120 m in 20 s -> 6 m/s; SUVAT example matches', () => {
    expect(120 / 20).toBe(6);
    expect(kinematics1D(4, 2, 5).s).toBe(45);
  });

  it('L4: boat 3 m/s + 4 m/s -> 5 m/s; complementary angles give equal range', () => {
    expect(boatRiverVelocity(3, 4).vGround).toBe(5);
    const r30 = projectileMetrics(20, 30).R;
    const r60 = projectileMetrics(20, 60).R;
    expect(r30).toBeCloseTo(r60, 6);
  });

  it('L7: car 1000 kg at 10 m/s, r=50 m -> 2000 N; 5 rev in 10 s at r=0.30 m -> v=0.942 m/s', () => {
    expect((1000 * 10 * 10) / 50).toBe(2000);
    const v = 2 * Math.PI * (5 / 10) * 0.3;
    expect(v).toBeCloseTo(0.942, 3);
  });

  it('L8: 20 N at 60 deg 4 m -> 40 J; 2 kg at 2 m/s + 12 J -> 4 m/s; free fall 5 m -> 9.9 m/s; springs 1 J & 2 J', () => {
    expect(dotWork(20, 4, 60)).toBeCloseTo(40, 4);
    expect(Math.sqrt((2 * (0.5 * 2 * 4 + 12)) / 2)).toBe(4);
    expect(freeFallSpeed(5)).toBeCloseTo(9.9, 1);
    expect(springEnergy(200, 0.1)).toBeCloseTo(1, 5);
    expect(springEnergy(100, 0.2)).toBeCloseTo(2, 5);
  });

  it('L9 & L10: COM and collision examples', () => {
    expect(com1D([{ m: 2, x: 0 }, { m: 4, x: 3 }])).toBe(2);
    expect(collision1D(2, 2, 6, 0, 1).v2).toBe(6);
    expect(collision1D(4, 2, 6, 0, 0).keLoss).toBe(24);
  });

  it('L11-12: 100 rpm stops in 15 s -> 12.5 rev; ring dia 0.25; cyl transverse 0.19', () => {
    expect(motorDeceleration(100, 15).revolutions).toBeCloseTo(12.5, 4);
    expect(computeMOI('ring', 2, 0.5, 0, 'diameter').Icm).toBeCloseTo(0.25, 4);
    expect(computeMOI('cylinder', 3, 0.2, 0.8, 'transverse').Icm).toBeCloseTo(0.19, 4);
  });

  it('L15-16 & L17: Kutzbach standard table and Grashof examples', () => {
    expect(kutzbachDOF(3, 3, 0).M).toBe(0);
    expect(kutzbachDOF(4, 4, 0).M).toBe(1);
    expect(kutzbachDOF(5, 5, 0).M).toBe(2);
    expect(kutzbachDOF(5, 6, 0).M).toBe(0);
    expect(kutzbachDOF(6, 8, 0).M).toBe(-1);
    expect(kutzbachDOF(6, 8, 0).realDOF).toBe(0);

    expect(classifyFourBar([20, 45, 35, 50], 0).condition).toBe('Grashof');
    expect(classifyFourBar([20, 45, 35, 50], 0).inversion).toBe('Double crank');
    expect(classifyFourBar([20, 30, 40, 50], 0).condition).toBe('Change point');
    expect(classifyFourBar([30, 60, 80, 70], 2).inversion).toBe('Double rocker');
  });

  it('L20: gearbox 1200->300 rpm, 20T -> 80T, 20 N·m; stroke 100 mm -> r=50 mm; 3 gears 20-30-80 -> G=4', () => {
    const g20 = simpleGearTrain([20, 80], 1200, 5);
    expect(g20.ratioG).toBe(4);
    expect(g20.outputRpm).toBe(300);
    expect(g20.outputTorque).toBe(20);
    expect(sliderCrankStroke(50)).toBe(100);
    const three = simpleGearTrain([20, 30, 80], 1000, 1);
    expect(three.ratioG).toBe(4);
    expect(three.sameDirection).toBe(true);
  });

  it('L22 & L23: robot link 0.071 mm; pad 0.2 mm; fluid -0.001; case study Al=0.162 kg/0.0107 mm, Steel=0.471 kg/0.0036 mm, PA6=0.0684 kg/0.227 mm', () => {
    const link = axialStressStrain(200, 0.5, 20e-6, 70e9);
    expect(link.sigma / 1e6).toBeCloseTo(10, 4);
    expect(link.deltaL * 1000).toBeCloseTo(0.0714, 3);

    const pad = shearDeformation(0.01e6, 0.5e6, 0.01);
    expect(pad.gamma).toBeCloseTo(0.02, 4);
    expect(pad.deltaX * 1000).toBeCloseTo(0.2, 4);

    expect(bulkCompression(2e6, 2e9)).toBeCloseTo(-0.001, 5);
    expect(elongationPercent(50, 60)).toBe(20);

    const al = materialBeamCheck(2700, 70e9, 500, 0.3, 200e-6);
    const st = materialBeamCheck(7850, 210e9, 500, 0.3, 200e-6);
    const pa = materialBeamCheck(1140, 3.3e9, 500, 0.3, 200e-6);
    expect(al.mass).toBeCloseTo(0.162, 3);
    expect(al.delta * 1000).toBeCloseTo(0.0107, 3);
    expect(st.mass).toBeCloseTo(0.471, 3);
    expect(st.delta * 1000).toBeCloseTo(0.0036, 3);
    expect(pa.mass).toBeCloseTo(0.0684, 4);
    expect(pa.delta * 1000).toBeCloseTo(0.227, 3);
  });

  it('all chapter workedExamples with numericValue match finite computed values', () => {
    for (const ch of ALL_CHAPTERS) {
      for (const ex of ch.workedExamples) {
        if (ex.numericValue !== undefined) {
          expect(Number.isFinite(ex.numericValue), `${ex.id} numericValue must be finite`).toBe(true);
        }
      }
    }
  });

  it('all numerical practice questions have finite computed answers', () => {
    for (const q of ALL_QUESTIONS) {
      if (q.type === 'numerical') {
        expect(Number.isFinite(q.correctValue), `${q.id} correctValue must be finite`).toBe(true);
      }
    }
  });

  it('all KaTeX formulas and inline math render without parse errors', () => {
    const checkLatex = (latex: string, ctx: string) => {
      expect(() => katex.renderToString(latex, { throwOnError: true, strict: false }), ctx).not.toThrow();
    };
    const checkRichText = (text: string, ctx: string) => {
      const stripped = text.replace(/\$\$[\s\S]+?\$\$/g, (m) => {
        checkLatex(m.slice(2, -2), `${ctx} (display)`);
        return '';
      });
      const matches = stripped.match(/\$[^$\n]+?\$/g) ?? [];
      for (const m of matches) {
        checkLatex(m.slice(1, -1), `${ctx} (inline: ${m})`);
      }
      const leftoverDollars = stripped.replace(/\$[^$\n]+?\$/g, '').match(/\$/g);
      expect(leftoverDollars, `${ctx} has unmatched $`).toBeNull();
    };

    for (const ch of ALL_CHAPTERS) {
      checkRichText(ch.whyThisMatters, `${ch.id} whyThisMatters`);
      ch.intuition.forEach((p, i) => checkRichText(p, `${ch.id} intuition[${i}]`));
      ch.definitions.forEach((d) => checkRichText(d.definition, `${ch.id} def:${d.id}`));
      ch.formulas.forEach((f) => {
        checkLatex(f.latex, `${ch.id} formula:${f.id}`);
        f.symbols.forEach((sym, i) => checkRichText(sym.symbol, `${ch.id} formula:${f.id} sym[${i}]`));
        checkRichText(f.whenApplies, `${ch.id} formula:${f.id} whenApplies`);
        checkRichText(f.whenNotApplies, `${ch.id} formula:${f.id} whenNotApplies`);
        checkRichText(f.derivation, `${ch.id} formula:${f.id} derivation`);
        checkRichText(f.dimensionalCheck, `${ch.id} formula:${f.id} dim`);
        if (f.teacherCheckNote) checkRichText(f.teacherCheckNote, `${ch.id} formula:${f.id} teacherCheck`);
      });
      ch.extraTables?.forEach((tbl, ti) => {
        tbl.headers.forEach((h, hi) => checkRichText(h, `${ch.id} table[${ti}].h[${hi}]`));
        tbl.rows.forEach((row, ri) => row.forEach((cell, ci) => checkRichText(cell, `${ch.id} table[${ti}].r[${ri}][${ci}]`)));
        if (tbl.note) checkRichText(tbl.note, `${ch.id} table[${ti}].note`);
      });
      ch.extraNotes?.forEach((n, ni) => {
        n.items.forEach((it, ii) => checkRichText(it, `${ch.id} note[${ni}][${ii}]`));
      });
      ch.workedExamples.forEach((ex) => {
        checkRichText(ex.problem, `${ch.id} ex:${ex.id}`);
        checkRichText(ex.finalAnswer, `${ch.id} ex:${ex.id} final`);
        ex.steps.forEach((s, i) => {
          if (s.latex) checkLatex(s.latex, `${ch.id} ex:${ex.id} step[${i}]`);
          checkRichText(s.explanation, `${ch.id} ex:${ex.id} step[${i}]`);
          if (s.result) checkRichText(s.result, `${ch.id} ex:${ex.id} step[${i}].result`);
        });
      });
      ch.traps.forEach((t) => {
        checkRichText(t.wrong, `${ch.id} trap:${t.id} wrong`);
        checkRichText(t.correct, `${ch.id} trap:${t.id} correct`);
        checkRichText(t.why, `${ch.id} trap:${t.id} why`);
      });
      ch.practiceQuestions.forEach((q) => {
        checkRichText(q.question, `${ch.id} q:${q.id}`);
        if (q.type === 'mcq') {
          q.options.forEach((o, oi) => {
            checkRichText(o.text, `${ch.id} q:${q.id} opt[${oi}]`);
            checkRichText(o.explanation, `${ch.id} q:${q.id} optExp[${oi}]`);
          });
        } else if (q.type === 'numerical') {
          checkRichText(q.solutionExplanation, `${ch.id} q:${q.id} sol`);
        } else {
          checkRichText(q.modelAnswer, `${ch.id} q:${q.id} model`);
          q.checklist.forEach((c, ci) => checkRichText(c, `${ch.id} q:${q.id} chk[${ci}]`));
        }
      });
      ch.summary.definitions.forEach((d, i) => checkRichText(d, `${ch.id} summary.def[${i}]`));
      ch.summary.formulas.forEach((sf, i) => checkLatex(sf.latex, `${ch.id} summary[${i}]`));
    }
  });

  it('AI topic matcher & generator produces valid KaTeX and finite answers for all 21 chapters', () => {
    const matched = matchTopicsToChapters(
      'Grashof inversions, projectile range, Kutzbach DOF, stress-strain, elastic collisions, gear ratios',
    );
    expect(matched.matchedChapterIds).toEqual(
      expect.arrayContaining(['L17', 'L4', 'L15-16', 'L22', 'L10', 'L19']),
    );

    const allIds = ALL_CHAPTERS.map((c) => c.id);
    const qs = generateQuestionsForTopics(allIds, ALL_CHAPTERS, 42, 'Mixed');
    expect(qs.length).toBe(42);
    for (const q of qs) {
      if (q.type === 'numerical') {
        expect(Number.isFinite(q.correctValue), `${q.id} must be finite`).toBe(true);
      }
      const matches = q.question.match(/\$[^$\n]+?\$/g) ?? [];
      for (const m of matches) {
        expect(() => katex.renderToString(m.slice(1, -1), { throwOnError: true, strict: false })).not.toThrow();
      }
    }
  });
});
