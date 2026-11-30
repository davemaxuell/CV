# CV presentation review

This review addresses presentation for AI engineering recruiters and master's admissions reviewers. It does not predict hiring or admission decisions. Existing CV content is the source of personal facts; metrics have not been independently audited.

## Findings and implemented changes

| Reviewer question | Previous obstacle | Change |
| --- | --- | --- |
| What is the candidate's focus? | Broad technology terms and many skill categories appeared before evidence. | More specific profile tagline; Skills follows experience, research, education, and projects. |
| What did the candidate contribute? | Impact was inside collapsed experience rows. | One visible contribution or scoped result for every role; full detail remains expandable. |
| What is the academic preparation? | Degree and GPA were far down the page; GPA required expansion. | Degree and GPA appear below About; GPA also appears in the closed Education entry. |
| What is the research contribution? | Long paper titles without an immediate study summary. | Visible author role, study scope/result, award tags, and a research-record summary with Google Scholar access. |
| Can I inspect the work? | Horizontal carousel hid projects; generic buttons obscured destinations. | All projects appear in a responsive grid; full descriptions, stack labels, descriptive accessible link names, and preserved direct app/repository links. |
| Can I trust the wording? | Unsupported 'state-of-the-art' language and ambiguous percentage notation. | Removed the unsupported claim, retained 'reported' qualifiers, wrote percentage-point units explicitly, and labeled GRPO as studying per the user's supplied experience. |
| Can I scan on a phone? | Organization names and roles were truncated. | Full titles wrap; dates stay on one line and summaries remain visible. |

The playful About voice, orange palette, official organization logos, solid borders, Lenis scrolling, and fixed interactive pet remain part of the site.

## Details still worth supplying

- Precise degree/major structure. Expected graduation is February 2027, confirmed by the owner and displayed in About and Education.
- Direct DOI, proceedings, or preprint links for the remaining research works. The owner-supplied Google Scholar citation for the HCLT 2025 multilingual multi-turn dataset paper was verified and linked directly from its collapsed publication row. Both HCLT 2026 handwriting papers are accepted for oral presentation, confirmed by the owner and labeled visibly; acceptance does not imply that the proceedings are already published.
- Evaluation protocol, baseline, held-out test size, and contribution ownership for reported results. Document counts are not represented as test-question counts; satisfaction is not represented as model accuracy.
- Dates for the BUFS research appointment and teaching assignment, plus public artifacts or supervisor details where appropriate.

These are credibility improvements requiring facts from the owner, not copywriting guesses. No missing details are shown as warnings to site visitors.

## AI Malpyeong competition addition (September 22, 2026)

- Official task: [2026 글쓰기 채점 능력 평가](https://kli.korean.go.kr/benchmark/taskOrdtm/taskList.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub01), July 1–August 25, 2026, National Institute of Korean Language.
- The [official leaderboard](https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04), last evaluated September 1, ranks BUFS_NLP / malpyeong-writer 19th of 53 teams ("전체 53 팀"; corrected on 2026-11-30 from an earlier reading of "top 19 out of 148 model submissions"). It reports RMSE 0.4690, Spearman 0.6950, and LLM Judge 4.4837. These are submission results; do not call this an award or imply this is the combined final judging rank.
- Owner confirmed the training-pipeline role, SFT followed by DPO (correcting the original DDPO wording), GRPO experimentation, and thinking/reasoning distillation. Other post-training methods are not established by the leaderboard and have not been invented for the CV.
- The project card surfaces the rank and contribution; its detail dialog and Recognition entry link to the public evidence. GRPO is now listed as hands-on experience in Skills based on this confirmed work.

## Global Innovation Build Challenge V2 award (October 27, 2026)

- The [public Devpost submission](https://devpost.com/software/slm_v1) identifies Dave Maxuell as its creator and lists **SLM_v2.1** as a winner of **Bronze (one per track)**. The [official project gallery](https://gibc-v2.devpost.com/project-gallery) also marks it as a winner.
- Devpost's October 26, 2026 winner notification confirms **Track 01 — Foundational LLM Development**. This is a track Bronze award, not the overall Grand Champion award. Private email contents and account-specific links are not included in the repository.
- The project entry now distinguishes the SCG-LM V2 pretraining-only base from the winning V2.1 submission. The [V2.1 model card](https://huggingface.co/davemaxuellkr/Global-Innovation-Build-Challenge-V2) documents benchmark-training-split fine-tuning and its evaluation limitations. The 52.76% four-task mean is task-tuned, not a pretraining-only comparison; the V2 baseline remains 47.12%.
- Certificates were not attached to the notification. Organizers said distribution would begin one week after the announcement. The CV links to the public award listing as evidence.
- On November 25, 2026, the official GIBC V2 Bronze Award certificate (`GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell_CANVA_PDF_PRINT.pdf`) was added to `public/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf`, confirming 3rd Place in the Foundational LLM Development Track (July 11 – October 1, 2026), and linked from both the Projects and Recognition sections.

## Reference guidance

- Stanford Career Education, resume guidance: https://careered.stanford.edu/sites/g/files/sbiybj22801/files/media/file/resume-and-cover-letter-examples.pdf
- Stanford Graduate Admissions, statements: https://gradadmissions.stanford.edu/apply/statements

The general principles are to make accomplishments inspectable and to connect preparation, research interests, and future direction. Individual employers and graduate programs use different criteria.
