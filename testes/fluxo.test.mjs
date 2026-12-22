import { test } from 'node:test';
import assert from 'node:assert/strict';
import { classificar } from '../scripts/risco.mjs';
import { faltas } from '../scripts/evidencia.mjs';
import { carregouSkill, temAnimacao } from '../.claude/hooks/animacao.mjs';
import { decidir } from '../.claude/hooks/trava-merge.mjs';

const ok = '## Issue\nCloses #1\n## Critérios de aceite\n- [x] filtra\n## Evidência\nnpm run verificar: ok';

test('CI, hooks, migrações e arquivo desconhecido são risco alto', () => {
  for (const a of ['.github/workflows/ci.yml', '.claude/settings.json', 'migracoes/001.sql', 'deploy.sh', 'package.json', 'docs/agents/domain.md', 'src/CLAUDE.md']) {
    assert.equal(classificar([a]), 'alto', a);
  }
  assert.equal(classificar([]), 'alto');
});

test('código é médio e documentação é baixo', () => {
  assert.equal(classificar(['src/lib/vagas.ts', 'testes/vagas.test.ts']), 'medio');
  assert.equal(classificar(['README.md']), 'baixo');
});

test('PR completo passa na evidência', () => {
  assert.deepEqual(faltas(ok, ['src/lib/vagas.ts']), []);
});

test('PR sem evidência ou sem print de tela reprova', () => {
  assert.ok(faltas('## Issue\n#1', []).length > 0);
  assert.ok(faltas(ok, ['src/app/page.tsx']).length > 0);
});

const pr = { arquivos: ['src/lib/vagas.ts'], checksOk: true };

test('trava de merge', () => {
  assert.match(decidir('gh pr merge 3 --squash', { autoMerge: false }, () => pr), /desligado/);
  assert.equal(decidir('gh pr merge 3 --squash', { autoMerge: true }, () => pr), null);
  assert.match(decidir('gh pr merge 3', { autoMerge: true }, () => ({ ...pr, checksOk: false })), /checks/);
  assert.match(decidir('gh pr merge 3', { autoMerge: true }, () => ({ ...pr, arquivos: ['.github/x.yml'] })), /alto/);
  assert.match(decidir('gh pr merge 3 --admin', { autoMerge: true }, () => pr), /admin/);
  assert.match(decidir('gh pr merge', { autoMerge: true }, () => pr), /número/);
  assert.match(decidir('git push origin main', { autoMerge: true }, () => pr), /main/);
  assert.match(decidir('gh -R a/b pr merge 3', { autoMerge: true }, () => pr), /use apenas/);
  assert.match(decidir('git -C ../x push origin HEAD:main', { autoMerge: true }, () => pr), /main/);
  assert.match(decidir('gh api -X PUT repos/a/b/pulls/3/merge', { autoMerge: true }, () => pr), /API/);
  assert.equal(decidir('git status', { autoMerge: false }, () => pr), null);
});

test('animação exige a skill animate', () => {
  assert.ok(temAnimacao('src/app/x.tsx', 'className="transition-opacity"'));
  assert.ok(!temAnimacao('src/app/x.tsx', 'const [p, startTransition] = useTransition()'));
  assert.ok(!temAnimacao('docs/x.md', 'transition'));
  assert.ok(carregouSkill({ skill: 'animate' }));
  assert.ok(carregouSkill({ file_path: '/x/.claude/skills/animate/SKILL.md' }));
  assert.ok(!carregouSkill({ skill: 'tdd' }));
});
