"""Playwright checks against a running production preview (default port 4173).
Run: py -3.13 scripts/verify_ui.py
Set CV_TEST_URL to test another deployment. Browser: installed Edge, headless.
"""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = os.environ.get('CV_TEST_URL', 'http://127.0.0.1:4173')
OUT = Path(__file__).resolve().parents[1] / '.artifacts' / 'ui'
OUT.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, channel='msedge')
    for width in (1440, 1000, 810, 390, 320):
        page = browser.new_page(viewport={'width': width, 'height': 1000 if width >= 810 else 844})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(URL, wait_until='networkidle')
        page.evaluate('document.fonts.ready')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'Overflow at {width}'
        assert page.evaluate('document.fonts.check(\'500 24px "General Sans"\')')
        assert page.evaluate('document.fonts.check(\'400 16px "Inter Display"\')')
        assert page.locator('.about-copy p').first.evaluate('(e)=>getComputedStyle(e).fontFamily').startswith('"Inter Display"')
        about_points=page.locator('.about-points')
        assert about_points.locator(':scope > li > strong').all_inner_texts()==['Education','Scholarships','Languages','Core Stack','Technical Experience','Experimenting']
        assert all(group.locator(':scope > ul > li').count()>=2 for group in about_points.locator(':scope > li').all())
        about_groups={g.locator(':scope > strong').inner_text(): g.locator(':scope > ul').inner_text() for g in about_points.locator(':scope > li').all()}
        assert all(s in about_groups['Experimenting'] for s in ('Looped Transformer','Latent Thinking','VLN'))
        assert {a.inner_text().replace(' ↗',''): a.get_attribute('href') for a in about_points.locator('a').all()}=={'Looped Transformer':'https://arxiv.org/pdf/2502.05171','VLN':'https://arxiv.org/pdf/2506.17221'}
        about_points_text = about_points.inner_text()
        assert all(s in about_points_text for s in ('Looped Transformer','Latent Thinking','VLN','Mixture of Experts, Mixture of Depths','RL post-training (PPO, DPO, GRPO, PRM)','PostgreSQL/pgvector','Expected February 2027','TOEFL iBT 5.0/6.0 (100/120)'))
        assert all(s not in about_points_text for s in ('Neural Architecture Search','CFPO','Decision Models','Interests','Spatial Understanding','Foundation Models for MLLMs'))
        assert '2027 Goal' not in about_points_text
        assert page.locator('.loss-landscape').count() == 0
        body_box = page.locator('.cv-content').bounding_box()
        if width == 1440:
            usable_width=page.evaluate('document.body.clientWidth')
            assert abs(body_box['x']-((usable_width-1240)/2+288))<1 and abs(body_box['width']-952)<1
            profile_box = page.locator('.profile-sticky').bounding_box()
            assert abs(profile_box['x'] - (usable_width - body_box['x'] - body_box['width'])) < 1
        elif width in (1000,810):
            assert abs(body_box['width']-(page.evaluate('document.body.clientWidth')-64))<1
            assert body_box['y'] >= 208
        for image in page.locator('img[src*="/logos/"],.profile-photo').all():
            assert image.evaluate('(i)=>i.complete && i.naturalWidth>0'), image.get_attribute('src')
        row=page.locator('#experience .resume-trigger').first
        assert row.get_attribute('aria-expanded')=='false'
        before=row.locator('..').bounding_box()['height']
        row.click()
        page.wait_for_timeout(500)
        assert row.get_attribute('aria-expanded')=='true'
        assert row.locator('..').bounding_box()['height']>before+50
        row.click()
        page.locator('.skill-chip').first.click()
        page.locator('#skill-detail').wait_for()
        page.locator('.skill-chip').first.click()
        page.locator('#projects').scroll_into_view_if_needed()
        cards=page.locator('.project-list .project-card')
        assert cards.count()==7
        card_boxes=[card.bounding_box() for card in cards.all()]
        assert max(b['width'] for b in card_boxes)-min(b['width'] for b in card_boxes)<=1, (width, [b['width'] for b in card_boxes])
        assert max(b['height'] for b in card_boxes)-min(b['height'] for b in card_boxes)<=1, (width, [b['height'] for b in card_boxes])
        radii=page.evaluate('''() => {
            const r = (sel) => parseFloat(getComputedStyle(document.querySelector(sel)).borderTopLeftRadius);
            return {
                profileCard: r('.profile-card'),
                profilePhoto: r('.profile-photo-frame'),
                resumeRow: r('.resume-row'),
                resumeLogo: r('.resume-logo > div'),
                resumeAward: r('.resume-award'),
                projectCard: r('.project-list .project-card'),
                projectLink: r('.project-list .project-link'),
                projectTab: r('.project-snapshot-tab'),
                skillChip: r('.skill-chip'),
                sectionControl: r('.section-toggle-control'),
            };
        }''')
        assert radii['profileCard']==12 and radii['profilePhoto']==6, radii
        assert radii['resumeRow']==8 and radii['resumeLogo']==6 and radii['resumeAward']==4, radii
        assert radii['projectCard']==8 and radii['projectLink']==6 and radii['projectTab']==4, radii
        assert radii['skillChip']==8 and radii['sectionControl']==4, radii
        for card in cards.all():
            assert card.locator('.project-overview li').count()==3, card.locator('h3').inner_text()
            assert card.locator('.project-brief').count()==0, card.locator('h3').inner_text()
            assert card.get_by_role('button',name=f"Read case study: {card.locator('h3').inner_text()}",exact=True).count()==1
        assert page.locator('#projects .project-snapshot-img').count()==5
        for snap in page.locator('#projects .project-snapshot-img').all():
            snap.scroll_into_view_if_needed()
            assert snap.evaluate('(i)=>i.complete && i.naturalWidth>0 ? true : new Promise((r)=>{ i.addEventListener("load",()=>r(i.naturalWidth>0),{once:true}); i.addEventListener("error",()=>r(false),{once:true}); })'), snap.get_attribute('src')
        assert page.locator('.project-list').evaluate('(e)=>e.scrollWidth<=e.clientWidth')
        for title in page.locator('.resume-title').all():
            assert title.evaluate('(e)=>e.scrollWidth<=e.clientWidth+1'), title.inner_text()
        assert page.locator('#experience .resume-summary').count()==7
        assert page.locator('#experience .resume-summary-item').count()>=14
        assert page.locator('#publications .resume-summary-item').count()==12
        assert page.locator('#publications .resume-preview-trigger').count()==0
        pub_rows=page.locator('#publications .resume-row')
        closed_pub_boxes=[r.bounding_box() for r in pub_rows.all()]
        assert max(b['width'] for b in closed_pub_boxes)-min(b['width'] for b in closed_pub_boxes)<=1, (width, [b['width'] for b in closed_pub_boxes])
        assert max(b['height'] for b in closed_pub_boxes)-min(b['height'] for b in closed_pub_boxes)<=1, (width, [b['height'] for b in closed_pub_boxes])
        closed_pub_height=closed_pub_boxes[0]['height']
        pub_trigger = page.locator('#publications .resume-trigger').first
        pub_trigger.click()
        page.wait_for_timeout(380)
        sibling_pub_boxes=[r.bounding_box() for r in pub_rows.all()[1:]]
        assert all(abs(b['height']-closed_pub_height)<=1 for b in sibling_pub_boxes), (width, closed_pub_height, [b['height'] for b in sibling_pub_boxes])
        pub_radii=page.evaluate('''() => {
            const r = (sel) => parseFloat(getComputedStyle(document.querySelector(sel)).borderTopLeftRadius);
            return {
                row: r('#publications .resume-row'),
                figureBox: r('#publications .paper-visual .project-snapshot'),
                abstractBox: r('#publications .publication-abstract'),
                figureImg: r('#publications .project-snapshot-frame--natural .project-snapshot-img'),
                award: r('#publications .resume-award'),
            };
        }''')
        assert pub_radii=={'row': 8, 'figureBox': 6, 'abstractBox': 6, 'figureImg': 4, 'award': 4}, pub_radii
        assert page.locator('#publications .publication-abstract').first.is_visible()
        assert 'Abstract' in page.locator('#publications .publication-abstract').first.inner_text()
        pub_row=page.locator('#publications .resume-row').first
        pub_figure=pub_row.locator('.paper-visual .project-snapshot')
        figure_box=pub_figure.bounding_box(); abstract_box=pub_row.locator('.publication-abstract').bounding_box(); title_box=pub_row.locator('.resume-title').bounding_box()
        if width>=1000:
            assert abs(figure_box['y']-abstract_box['y'])<=1 and figure_box['x']+figure_box['width']<abstract_box['x'], (width, figure_box, abstract_box)
            assert abs(figure_box['x']-title_box['x'])<=1, (width, figure_box['x'], title_box['x'])
        else:
            assert abstract_box['y']+abstract_box['height']<=figure_box['y'], (width, abstract_box, figure_box)
            assert abs(abstract_box['x']-title_box['x'])<=1, (width, abstract_box['x'], title_box['x'])
        pub_figure.locator('.project-snapshot-img').scroll_into_view_if_needed()
        assert pub_figure.locator('.project-snapshot-img').evaluate('(i)=>i.complete && i.naturalWidth>0 ? true : new Promise((r)=>{ i.addEventListener("load",()=>r(i.naturalWidth>0),{once:true}); i.addEventListener("error",()=>r(false),{once:true}); })')
        assert pub_figure.locator('figcaption').inner_text().startswith('Figure ')
        assert pub_figure.locator('a.project-snapshot-frame').get_attribute('href').startswith('/papers/')
        pub_trigger.click()
        page.wait_for_timeout(260)
        assert page.locator('#projects .project-overview li').count()==21
        assert page.locator('#projects .project-brief').count()==0
        assert 'GPA: 4.25 / 4.50, Expected graduation: Feb. 2027' in page.locator('#education .resume-summary').first.inner_text()
        assert page.locator('#publications .resume-status').all_text_contents()==['Published in proceedings']*2
        hclt_links = page.get_by_role('link', name='View paper on KoreaScience:', exact=False)
        assert hclt_links.count() == 2
        assert {link.get_attribute('href') for link in hclt_links.all()} == {
            'https://koreascience.kr/article/CFKO202630154054759.do',
            'https://koreascience.kr/article/CFKO202630057630354.page?lang=ko',
        }
        kiise_link = page.get_by_role('link', name='View paper on Journal of KIISE:', exact=False)
        assert kiise_link.count() == 1
        assert kiise_link.get_attribute('href') == 'https://jok.kiise.or.kr/digital-library/109632'
        assert '3 first-author works' in page.locator('#publications .section-context').inner_text()
        for link in page.locator('.cv-navigation a').all():
            assert page.locator(link.get_attribute('href')).count()==1
        assert 'Cheongeum (청음)' in page.locator('#projects').inner_text()
        assert 'SGIS Dongne Type' not in page.locator('#projects').inner_text()
        assert 'Silla Road' not in page.locator('#projects').inner_text()
        assert 'XAI · Hallucination' not in page.locator('#projects').inner_text()
        assert page.get_by_role('link',name='View project: PharmaAgent OS',exact=True).get_attribute('href')=='https://pharmaagent-os-ochre.vercel.app/'
        assert page.get_by_role('link',name="View Factors Affecting Korea's Tourism Industry on GitHub",exact=True).get_attribute('href')=='https://github.com/davemaxuell/korea-tourism-forecasting'
        assert page.get_by_role('link',name='View SLM_v2.1 — 46M Language Model on GitHub',exact=True).get_attribute('href')=='https://github.com/davemaxuell/Global-Innovation-Build-Challenge-V2'
        assert page.get_by_role('link',name='View SLM_v2.1 — 46M Language Model on Hugging Face',exact=True).get_attribute('href')=='https://huggingface.co/davemaxuellkr/Global-Innovation-Build-Challenge-V2'
        assert page.get_by_role('link',name='View SLM_v2.1 — 46M Language Model on Devpost',exact=True).get_attribute('href')=='https://devpost.com/software/slm_v1'
        assert page.get_by_role('link',name='View certificate for SLM_v2.1 — 46M Language Model',exact=True).get_attribute('href')=='/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf'
        assert page.get_by_role('link',name='View Korean Essay Scoring — AI Malpyeong on Hugging Face',exact=True).get_attribute('href')=='https://huggingface.co/davemaxuellkr/260814-writer-model'
        assert page.get_by_role('link',name='Official leaderboard: Korean Essay Scoring — AI Malpyeong',exact=True).get_attribute('href')=='https://kli.korean.go.kr/benchmark/taskOrdtm/taskLeaderBoard.do?taskOrdtmId=205&clCd=ING_TASK&subMenuId=sub04'
        assert page.get_by_role('button',name='Read case study: Korean Essay Scoring — AI Malpyeong',exact=True).count()==1
        assert page.locator('#recognition .recognition-row').count()==5
        assert 'Excellent Paper Award' not in page.locator('#recognition').inner_text()
        assert '3rd Place (Bronze), Track 01: Foundational LLM Development' in page.locator('#recognition').inner_text()
        assert page.get_by_role('link',name='Certificate (PDF): Global Innovation Build Challenge V2 — SLM_v2.1',exact=True).get_attribute('href')=='/certificates/GIBC_V2_SLM_v2_1_Bronze_Dave_Maxuell.pdf'
        assert 'Course Completion Certificates' in page.locator('#certificates').inner_text()
        assert page.locator('#certificates .recognition-row').count()==5
        assert page.get_by_role('link',name='View certificate: End-to-End Deep Learning (딥러닝 한번에 끝내기)',exact=True).get_attribute('href')=='https://drive.google.com/file/d/184AS_GqFYK33qzPr4QfVGMuaq2vQD98c/view?usp=sharing'
        assert page.get_by_role('link',name='View certificate: MLOps Essentials: Model Deployment to Operations (MLOps의 정석: AI 모델 배포부터 운영까지)',exact=True).get_attribute('href')=='https://drive.google.com/file/d/1_y2flKGx9G1N49SX-_ISFBmgQGHVjJgv/view?usp=sharing'
        lang_text=page.locator('#language-skills').inner_text()
        assert all(s in lang_text for s in ('Indonesian','Native','Korean','TOPIK Level 6 (263 / 300)','English','TOEFL iBT 5.0 / 6.0 (100 / 120)','TOEIC 955 / 990','IELTS Academic 7.5','2024','2026','2021'))
        language_groups=page.locator('.language-list > .language-group')
        assert language_groups.count()==3
        assert page.locator('.language-list .language-credential').count()==5
        language_rows={round(box['y']) for box in (li.bounding_box() for li in language_groups.all())}
        assert len(language_rows)==3, (width, language_rows)
        assert 'Highest Tier' not in lang_text and 'Proficiency' not in lang_text
        project_trigger=page.get_by_role('button',name='Read case study: Cheongeum (청음) — Voice AI Public-Service Agent',exact=True)
        project_trigger.click()
        dialog=page.get_by_role('dialog')
        dialog.wait_for()
        assert dialog.evaluate('(e)=>e.contains(document.activeElement)')
        assert dialog.locator('.case-section h3').all_inner_texts()==['Problem','Approach','Key decisions','Evaluation','Results','Limitations','Role']
        assert dialog.locator('.case-decisions li').count()>=3
        dialog.get_by_role('button',name='Approval',exact=True).click()
        assert dialog.get_by_role('button',name='Approval',exact=True).get_attribute('aria-pressed')=='true'
        assert 'blocked until the user approves' in dialog.locator('.project-snapshot-caption').inner_text()
        assert dialog.locator('.project-snapshot-img').evaluate('(i)=>i.complete && i.naturalWidth>0 ? true : new Promise((r)=>{ i.addEventListener("load",()=>r(i.naturalWidth>0),{once:true}); i.addEventListener("error",()=>r(false),{once:true}); })')
        page.keyboard.press('Escape')
        page.get_by_role('dialog').wait_for(state='hidden')
        if width < 810:
            page.get_by_role('button',name='Open profile menu').click()
            page.locator('#mobile-profile-menu').wait_for()
        cv_link=page.get_by_role('link',name='View CV',exact=True).filter(visible=True)
        assert cv_link.get_attribute('href')=='https://docs.google.com/document/d/1fJ1FdzzXGrje7FAMMglRCvJLzkBgA7TI/edit#heading=h.fpj7oqtimrw9'
        assert cv_link.get_attribute('target')=='_blank'
        assert 'noopener' in cv_link.get_attribute('rel')
        paper_cv_link=page.locator('#links').get_by_role('link',name='Paper CV (Google Docs)',exact=True)
        assert paper_cv_link.get_attribute('href')=='https://docs.google.com/document/d/1fJ1FdzzXGrje7FAMMglRCvJLzkBgA7TI/edit#heading=h.fpj7oqtimrw9'
        assert paper_cv_link.get_attribute('target')=='_blank'
        assert 'noopener' in paper_cv_link.get_attribute('rel')
        tech_text=page.locator('#tech-stack').inner_text()
        assert all(s in tech_text for s in ('LangChain','CUDA','Claude Code','Codex','Cursor'))
        assert page.locator('.contact-form').evaluate('(f)=>!f.checkValidity()')
        assert page.get_by_role('button',name='Open email draft',exact=True).count()==1
        page.evaluate('document.activeElement.blur(); window.scrollTo(0,0)')
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT/f'viewport-{width}.png'))
        page.screenshot(path=str(OUT/f'page-{width}.png'),full_page=True)
        assert '\u00b7' not in page.locator('body').inner_text(), 'Unexpected middle dot in rendered text'
        assert page.evaluate("() => !Array.from(document.querySelectorAll('*')).some(el => getComputedStyle(el, '::before').content.includes('\\u00b7') || getComputedStyle(el, '::after').content.includes('\\u00b7'))"), 'Unexpected middle dot in CSS pseudo-element'
        unity = page.evaluate('''() => {
            const pick = (sel) => Array.from(document.querySelectorAll(sel)).map((el) => {
                const cs = getComputedStyle(el);
                return `${cs.fontFamily}|${cs.fontSize}|${cs.fontWeight}|${cs.color}`;
            });
            return {
                dateStyles: Array.from(new Set(pick('.resume-date, .project-period, .recognition-date, .language-year'))),
                titleStyles: Array.from(new Set(pick('.resume-title, .project-copy h3, .recognition-heading h3, .language-name'))),
            };
        }''')
        assert len(unity['dateStyles']) == 1, (width, unity['dateStyles'])
        assert len(unity['titleStyles']) == 1, (width, unity['titleStyles'])
        if width >= 1000:
            date_positions = page.evaluate('''() => {
                const checks = [];
                const checkRow = (sel, dateSel, boxSel) => {
                    for (const row of document.querySelectorAll(sel)) {
                        const date = row.querySelector(dateSel);
                        const box = boxSel ? row.querySelector(boxSel) : row;
                        if (!date || !box) continue;
                        const dr = date.getBoundingClientRect();
                        const br = box.getBoundingClientRect();
                        checks.push({
                            sel,
                            topGap: dr.top - br.top,
                            rightGap: br.right - dr.right,
                        });
                    }
                };
                checkRow('#experience .resume-row', '.resume-date', null);
                checkRow('#publications .resume-row', '.resume-date', null);
                checkRow('#education .resume-row', '.resume-date', null);
                checkRow('#projects .project-card', '.project-period', null);
                checkRow('#recognition .recognition-row', '.recognition-date', null);
                checkRow('#certificates .recognition-row', '.recognition-date', null);
                return checks;
            }''')
            assert all(c['topGap'] <= 24 and c['rightGap'] <= 48 for c in date_positions), date_positions
        assert not errors, errors
        print(json.dumps({'width':width,'layout':'pass','fonts':'pass','logos':'pass','accordion':'pass','project_grid':'pass','visible_evidence':'pass','dialogs':'pass','cv_link':'pass'}),flush=True)
        page.close()
    reduced=browser.new_page(reduced_motion='reduce',viewport={'width':390,'height':844})
    reduced.goto(URL,wait_until='networkidle')
    assert reduced.locator('.cv-shell').evaluate('(e)=>getComputedStyle(e).animationName')=='none'
    reduced.locator('#tech-stack').scroll_into_view_if_needed()
    assert reduced.locator('.tech-track').evaluate('(e)=>getComputedStyle(e).animationName')=='none'
    pet=reduced.locator('.floating-pet')
    pet.scroll_into_view_if_needed()
    assert pet.get_by_role('button',name='Play pet animation').is_visible()
    assert pet.locator('img').evaluate('(e)=>e.complete && e.naturalWidth>0')
    pet.get_by_role('button',name='Play pet animation').click()
    reduced.wait_for_function("!document.querySelector('.floating-pet canvas').classList.contains('invisible')")
    pet.get_by_role('button',name='Pause pet animation').click()
    print('Reduced motion, static tech strip, pet opt-in: pass',flush=True)
    browser.close()
