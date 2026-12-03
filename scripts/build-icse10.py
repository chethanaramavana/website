"""Build ICSE Grade 10 notes, MCQs, Paper 02s and sample papers from the plain-text sources in work/icse10-src.

Notes  (notes-NN.txt):  @chapter N | slug | title | subtitle ; @sheet T ; - item ; @lesson board|challenge | T ;
                        f: formula ; x: explanation ; pic: {json} or =geo(...) ; q: question ; u: 1,2 ; s: step ; r: result ; qpic: {json} ; t: type
MCQs   (mcq-NN.txt):    @quiz N | title ; q: topic | prompt ; + right ; - wrong ; s: solution ;
                        a: topic | assertion || reason || answer-index ; s: solution
Papers (paper-NN.txt / sp-NN.txt): @paper N | focus ; m: question ; + right ; - wrong ;
                        ar: assertion || reason || answer-index ; w NN: text ; | sub-part ; sol NN: text ; case: text ; fig NN: {json}
Text is taken as written (LaTeX such as \\ne stays as it is).
Usage: python3 scripts/build-icse10.py [source-folder] [site-root]
"""
import json, re, sys, hashlib, glob, os
ROOT = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'work', 'icse10-src')
AR = ['Both A and R are true, and R is the correct explanation of A.', 'Both A and R are true, but R is not the correct explanation of A.', 'A is true, but R is false.', 'A is false, but R is true.']
CHAPTERS = [
    ('icse10-gst', 'GST (Goods and Services Tax)'), ('icse10-banking', 'Banking (Recurring Deposit Accounts)'),
    ('icse10-shares-dividend', 'Shares and Dividend'), ('icse10-linear-inequations', 'Linear Inequations (in one variable)'),
    ('icse10-quadratic-equations', 'Quadratic Equations'), ('icse10-quadratic-problems', 'Solving (Simple) Problems (Based on Quadratic Equations)'),
    ('icse10-ratio-proportion', 'Ratio and Proportion (Including Properties and Uses)'), ('icse10-remainder-factor-theorems', 'Remainder and Factor Theorems'),
    ('icse10-matrices', 'Matrices'), ('icse10-arithmetic-progression', 'Arithmetic Progression'),
    ('icse10-geometric-progression', 'Geometric Progression'), ('icse10-reflection', 'Reflection'),
    ('icse10-section-midpoint', 'Section and Mid-Point Formula'), ('icse10-equation-of-line', 'Equation of a Line'),
    ('icse10-similarity', 'Similarity'), ('icse10-loci', 'Loci (Locus and Its Constructions)'),
    ('icse10-circles', 'Circles'), ('icse10-tangents-chords', 'Tangents and Intersecting Chords'),
    ('icse10-constructions-circles', 'Constructions (Circles)'), ('icse10-cylinder-cone-sphere', 'Cylinder, Cone and Sphere'),
    ('icse10-trigonometric-identities', 'Trigonometrical Identities'), ('icse10-heights-distances', 'Heights and Distances'),
    ('icse10-graphical-representation', 'Graphical Representation (Histograms and Ogives)'), ('icse10-central-tendency', 'Measures of Central Tendency'),
    ('icse10-probability', 'Probability'),
]
CH = {i + 1: c for i, c in enumerate(CHAPTERS)}

def lines(path):
    for raw in open(path, encoding='utf8'):
        raw = raw.rstrip('\n')
        if raw.strip() == '' or raw.lstrip().startswith('##'):
            continue
        yield raw

def kv(line):
    m = re.match(r'^([a-z]+(?: \d+)?):\s?(.*)$', line)
    return (m.group(1), m.group(2)) if m else (None, line)

def place(key, right, wrongs):
    """Put the right option in a position fixed by a hash of the question."""
    pos = int(hashlib.md5(key.encode()).hexdigest(), 16) % 4
    opts = list(wrongs[:3]); opts.insert(pos, right)
    return opts, pos

def figure(v):
    """A picture is JSON, or '=' followed by a call to a helper in figures.py."""
    if v.startswith('='):
        sys.path.insert(0, SRC)
        import figures
        return eval(v[1:], vars(figures))
    return json.loads(v)

def notes(path):
    ch = None; cur = None; ex = None
    for line in lines(path):
        if line.startswith('@chapter'):
            n, slug, title, sub = [x.strip() for x in line[8:].split('|')]
            ch = {'slug': slug, 'number': int(n), 'grade': 10, 'board': 'ICSE', 'title': title, 'subtitle': sub, 'sheet': [], 'lessons': []}
            assert slug == CH[int(n)][0], (slug, CH[int(n)])
        elif line.startswith('@sheet'):
            ch['sheet'].append({'title': line[6:].strip(), 'items': []}); cur = None
        elif line.startswith('- ') and cur is None:
            ch['sheet'][-1]['items'].append(line[2:])
        elif line.startswith('@lesson'):
            lvl, title = [x.strip() for x in line[7:].split('|', 1)]
            cur = {'title': title, 'level': lvl, 'formulas': [], 'examples': []}; ch['lessons'].append(cur); ex = None
        else:
            k, v = kv(line)
            if k == 'f': cur['formulas'].append(v)
            elif k == 'pic': cur['picture'] = figure(v)
            elif k == 'x': cur.setdefault('explain', []).append(v)
            elif k == 'sim': cur.setdefault('sims', []).append(v)
            elif k == 'q': ex = {'question': v, 'steps': []}; cur['examples'].append(ex)
            elif k == 'u': ex['use'] = [cur['formulas'][int(i) - 1] for i in v.split(',')]
            elif k == 's': ex['steps'].append(v)
            elif k == 'r': ex['result'] = v
            elif k == 't': ex['type'] = v
            elif k == 'qpic': ex['picture'] = figure(v)
            else: raise ValueError(f'{path}: cannot read line: {line[:80]}')
    for l in ch['lessons']:
        for e in l['examples']:
            assert e['steps'] and 'result' in e, (path, e['question'][:60])
    return ch

def quiz(path):
    q = None; out = None
    for line in lines(path):
        if line.startswith('@quiz'):
            n, title = [x.strip() for x in line[5:].split('|', 1)]
            assert title == CH[int(n)][1], (title, CH[int(n)])
            out = {'chapter': int(n), 'title': title, 'questions': []}; continue
        k, v = kv(line)
        if k == 'q':
            topic, prompt = [x.strip() for x in v.split('|', 1)]
            q = {'prompt': prompt, 'right': None, 'wrong': [], 'topic': topic}; out['questions'].append(q)
        elif k == 'a':
            topic, rest = [x.strip() for x in v.split('|', 1)]
            a, r, ans = [x.strip() for x in rest.split('||')]
            q = {'prompt': f'Assertion (A): {a}\nReason (R): {r}', 'options': AR, 'answer': int(ans), 'topic': topic, 'assertion': True}; out['questions'].append(q)
        elif line.startswith('+ '): q['right'] = line[2:]
        elif line.startswith('- '): q['wrong'].append(line[2:])
        elif k == 's': q['solution'] = v
        else: raise ValueError(f'{path}: cannot read line: {line[:80]}')
    for q in out['questions']:
        if 'right' in q:
            assert q['right'] is not None and len(q['wrong']) == 3, (path, q['prompt'][:60])
            assert len({q['right'], *q['wrong']}) == 4, ('repeated option', path, q['prompt'][:60])
            q['options'], q['answer'] = place(q['prompt'], q.pop('right'), q.pop('wrong'))
        assert q.get('solution'), (path, q['prompt'][:60])
    return out

def paper(path, sample):
    p = None; cur = None
    for line in lines(path):
        if line.startswith('@paper'):
            n, focus = [x.strip() for x in line[6:].split('|', 1)]
            if sample:
                p = {'id': f'icse10-sp-{int(n):02d}', 'chapter': 'Sample Papers', 'chapterNumber': 26, 'paperNumber': f'{int(n):02d}', 'grade': 10, 'board': 'ICSE', 'book': 'ICSE Mathematics · 2027 board pattern'}
            else:
                slug, title = CH[int(n)]
                p = {'id': f'{slug}-02', 'chapter': title, 'chapterNumber': int(n), 'paperNumber': '02', 'grade': 10, 'board': 'ICSE', 'book': 'Selina Concise Mathematics'}
            p.update({'focus': focus, 'mcqs': [], 'assertions': [], 'written': {}, 'caseStudy': '', 'answerKey': [], 'solutions': {}})
            continue
        k, v = kv(line)
        if k == 'm':
            cur = {'number': len(p['mcqs']) + 1, 'question': v, 'right': None, 'wrong': []}; p['mcqs'].append(cur)
        elif line.startswith('+ '): cur['right'] = line[2:]
        elif line.startswith('- '): cur['wrong'].append(line[2:])
        elif k == 'ar':
            a, r, ans = [x.strip() for x in v.split('||')]
            p['assertions'].append({'number': len(p['mcqs']) + len(p['assertions']) + 1, 'assertion': a, 'reason': r, '_ans': int(ans)})
        elif k and k.startswith('w '):
            cur = k[2:]; p['written'][cur] = v
        elif line.startswith('| '):
            w = p['written'][cur]; p['written'][cur] = (w if isinstance(w, list) else ([w] if w else [])) + [line[2:]]
        elif k and k.startswith('sol '): p['solutions'][k[4:]] = v
        elif k and k.startswith('fig '): p.setdefault('figures', {})[k[4:]] = json.loads(v)
        elif k == 'case': p['caseStudy'] = v
        else: raise ValueError(f'{path}: cannot read line: {line[:80]}')
    for m in p['mcqs']:
        assert m['right'] and len(m['wrong']) == 3 and len({m['right'], *m['wrong']}) == 4, (path, m['question'][:60])
        m['options'], ans = place(m['question'], m.pop('right'), m.pop('wrong')); p['answerKey'].append(ans)
    for a in p['assertions']: p['answerKey'].append(a.pop('_ans'))
    want = list(range(16, 25)) if sample else list(range(17, 25))
    assert sorted(map(int, p['written'])) == want, (path, sorted(p['written']))
    assert sorted(map(int, p['solutions'])) == want, (path, 'solutions', sorted(p['solutions']))
    assert len(p['mcqs']) == (13 if sample else 4) and len(p['assertions']) == 2, path
    return p

def main():
    reader = {}
    for f in sorted(glob.glob(os.path.join(SRC, 'notes-*.txt'))):
        c = notes(f); reader[c['slug']] = c
    qs = [quiz(f) for f in sorted(glob.glob(os.path.join(SRC, 'mcq-*.txt')))]
    for q in qs: assert len(q['questions']) == 30, (q['title'], len(q['questions']))
    p2 = [paper(f, False) for f in sorted(glob.glob(os.path.join(SRC, 'paper-*.txt')))]
    sp = [paper(f, True) for f in sorted(glob.glob(os.path.join(SRC, 'sp-*.txt')))]
    reader = dict(sorted(reader.items(), key=lambda kv: kv[1]['number']))
    out = {
        'lib/icse10-reader-notes.json': reader,
        'lib/free-quizzes/icse10.json': sorted(qs, key=lambda q: q['chapter']),
        'lib/icse10-papers-02.json': {'papers': sorted(p2, key=lambda p: p['chapterNumber']), 'notes': []},
        'lib/icse10-sample-papers.json': {'papers': sp, 'notes': []},
    }
    for rel, data in out.items():
        os.makedirs(os.path.dirname(os.path.join(ROOT, rel)), exist_ok=True)
        with open(os.path.join(ROOT, rel), 'w', encoding='utf8') as fh:
            json.dump(data, fh, ensure_ascii=False, indent=1)
    print('notes', len(reader), 'examples', sum(len(l['examples']) for c in reader.values() for l in c['lessons']),
          '| quizzes', len(qs), '| paper 02', len(p2), '| sample papers', len(sp))

if __name__ == '__main__':
    main()
