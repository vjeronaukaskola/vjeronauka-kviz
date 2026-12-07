"""Build additive lessons; never rewrite earlier lesson data."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent

def build(number, slug, title, pages, rows, texts, notes, tables=None, note=''):
    questions = []
    for line in rows.strip().splitlines():
        page, section, q, answer, *wrong = line.split('|')
        assert len(wrong) == 3, q
        i = len(questions); correct = (i * 3 + 2) % 4
        opts = wrong[:]; opts.insert(correct, answer)
        assert len(set(opts)) == 4
        questions.append(dict(id=f'{slug}-q{i+1:03}', q=q, opts=opts, correct=correct,
            ex=f'Prema rubrici „{section}” (str. {page}): {answer}', page=int(page), section=section, afterIntro=section!='Uvod'))
    exercises=[]; spec=[]; extra=[]
    def clean(w): return re.sub(r'^[^\w]+|[^\w]+$', '', w)
    for title_e, kind, source, text, words in texts:
        n=len(exercises)+1; parts=text.split(); remaining=list(range(len(parts))); indices=[]
        for w in words.split():
            i=next((i for i in remaining if clean(parts[i])==w),None)
            assert i is not None,(title_e,w)
            indices.append(i); remaining.remove(i)
        assert 2<=len(indices)<=15
        exercises.append(dict(id=f'{slug}-s{n:03}',clozeId=f'{slug}-d{n:03}',title=title_e,kind=kind,source=source,parts=parts,clozeWords=words.split()))
        spec.append(sorted(indices)); extra.append(list(dict.fromkeys(parts[i] for i in remaining if len(clean(parts[i]))>=4))[:3])
    lesson=dict(id=slug,title=title,pages=pages,questions=questions,exercises=exercises,competencies=[],focus=f'{len(questions)} pitanja · {len(exercises)} tekstova za slaganje i dopunjavanje.',notes=notes,note=note)
    if tables: lesson['tables']=tables
    (ROOT/f'data/lesson-{number:02}.js').write_text('/* Štampane stranice '+pages+'. */\nVQ_LESSON_DATA.push('+json.dumps(dict(lesson=lesson,spec=spec,extra=extra),ensure_ascii=False,indent=2)+');\n',encoding='utf-8')
    print(f'Lekcija {number}: {len(questions)} pitanja, {len(exercises)} slaganja i dopunjavanja.')
