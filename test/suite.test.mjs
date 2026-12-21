import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { inspectMembers, readManifest } from '../src/members.mjs'
import { summarizeMembers } from '../samples/quickstart/run.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'))
const finClose = JSON.parse(readFileSync(path.join(root, 'fin-close.json'), 'utf8'))

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, out)
    else out.push(full)
  }
  return out
}

async function fixture(files) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'dsh-suite-fixture-'))
  for (const [rel, value] of Object.entries(files)) {
    const full = path.join(dir, rel)
    await mkdir(path.dirname(full), { recursive: true })
    await writeFile(full, typeof value === 'string' ? value : `${JSON.stringify(value, null, 2)}\n`)
  }
  return dir
}

test('manifest members match package dependencies', () => {
  const manifest = readManifest(root)
  const deps = Object.keys(pkg.dependencies || {}).sort()
  assert.deepEqual(manifest.members.map((member) => member.name).sort(), deps)
})

test('package ships samples, src and a complete offline demo', () => {
  for (const entry of ['samples', 'src']) assert.ok(pkg.files.includes(entry), `files[] lacks ${entry}`)
  const demo = pkg.dsh.demo
  assert.equal(demo.network, false)
  assert.deepEqual(demo.external, [])
  assert.ok(existsSync(path.join(root, demo.sample)))
  assert.ok(existsSync(path.join(root, demo.expect)))
  assert.ok(existsSync(path.join(root, demo.screenshot)))
})

test('quickstart --json matches the golden file', () => {
  const stdout = execFileSync(process.execPath, ['samples/quickstart/run.mjs', '--json'], { cwd: root, encoding: 'utf8' })
  const actual = JSON.parse(stdout)
  const expected = JSON.parse(readFileSync(path.join(root, pkg.dsh.demo.expect), 'utf8'))
  assert.deepEqual(actual, expected)
})

test('quickstart --check exits 0', () => {
  execFileSync(process.execPath, ['samples/quickstart/run.mjs', '--check'], { cwd: root, stdio: 'pipe' })
})

test('src and samples contain no network calls', () => {
  const network = /(^|[^\w.])(fetch\s*\(|axios|http\.request|https\.request|net\.connect|new WebSocket|undici)/
  for (const dir of ['src', 'samples']) {
    for (const file of walk(path.join(root, dir))) {
      assert.ok(!network.test(readFileSync(file, 'utf8')), `network call in ${path.relative(root, file)}`)
    }
  }
})

test('missing package.json raises E_SUITE_MANIFEST_MISSING', async () => {
  const dir = await fixture({})
  try {
    assert.throws(() => readManifest(dir), /E_SUITE_MANIFEST_MISSING/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('patch without a dependency raises E_SUITE_PATCH_MISMATCH', async () => {
  const dir = await fixture({
    'package.json': {
      name: 'fixture-suite',
      version: '1.0.0',
      dsh: { bundle: { patch: './cordis.patch.yml' } },
      dependencies: { alpha: '1.0.0', beta: '1.0.0' },
    },
    'cordis.patch.yml': '- insert:\n    - id: alpha\n      name: alpha\n',
  })
  try {
    assert.throws(() => readManifest(dir), /E_SUITE_PATCH_MISMATCH/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('installed member at another version raises E_SUITE_VERSION_MISMATCH', async () => {
  const dir = await fixture({
    'package.json': {
      name: 'fixture-suite',
      version: '1.0.0',
      dsh: { bundle: { patch: './cordis.patch.yml' } },
      dependencies: { alpha: '1.0.0' },
    },
    'cordis.patch.yml': '- insert:\n    - id: alpha\n      name: alpha\n',
    'node_modules/alpha/package.json': { name: 'alpha', version: '9.9.9' },
  })
  try {
    assert.throws(() => inspectMembers(dir), /E_SUITE_VERSION_MISMATCH/)
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('quickstart summary treats a disabled member as not ok', () => {
  const enabled = summarizeMembers([{ id: 'a', profile_row: 'enabled' }, { id: 'b', profile_row: 'enabled' }])
  assert.equal(enabled.summary.ok, true)
  assert.equal(enabled.summary.resolved, 2)
  const disabled = summarizeMembers([{ id: 'a', profile_row: 'enabled' }, { id: 'b', profile_row: 'disabled' }])
  assert.equal(disabled.summary.ok, false)
  assert.equal(disabled.summary.resolved, 1)
  assert.equal(disabled.missing, 0)
})

test('npm dependencies stay exact and never carry the GitHub addon', () => {
  const deps = Object.entries(pkg.dependencies || {})
  assert.equal(deps.length, 4, 'the npm suite must keep exactly four members')
  for (const [id, spec] of deps) {
    assert.match(spec, /^\d+\.\d+\.\d+$/, `${id} must be an exact npm version`)
  }
  assert.equal('dsh-fin-statement' in (pkg.dependencies || {}), false, 'fin-close must stay out of npm dependencies')
})

test('fin-close pin is a fixed GitHub commit with a separate version table', () => {
  assert.equal(finClose.schema, 'dsh-finops-suite/fin-close/v1')
  assert.equal(finClose.addon.id, 'dsh-fin-statement')
  assert.match(finClose.addon.version, /^\d+\.\d+\.\d+$/)
  assert.match(finClose.addon.spec, /^github:PerryLink\/dsh-fin-statement#[0-9a-f]{40}$/)
  assert.equal(finClose.addon.spec.includes(pkg.version), false)
  assert.match(finClose.not_a_dependency_reason, /blockExoticSubdeps|ERR_PNPM_EXOTIC_SUBDEP/)
})

test('fin-close files ship and docs state 4 npm + 1 GitHub', () => {
  for (const entry of ['FIN-CLOSE.md', 'fin-close.json', 'install-fin-close.sh', 'install-fin-close.ps1']) {
    assert.ok(pkg.files.includes(entry), `files[] lacks ${entry}`)
    assert.ok(existsSync(path.join(root, entry)), `${entry} missing`)
  }
  const doc = readFileSync(path.join(root, 'FIN-CLOSE.md'), 'utf8')
  assert.match(doc, /5 件套 = 4 npm \+ 1 GitHub/)
  assert.match(doc, /不是 npm 5 成员套件/)
  assert.ok(doc.includes(finClose.addon.spec), 'FIN-CLOSE.md must carry the pinned spec')
  assert.match(doc, /ERR_PNPM_EXOTIC_SUBDEP/)
  const readme = readFileSync(path.join(root, 'README.md'), 'utf8')
  assert.match(readme, /fin-close/i)
  assert.ok(readme.includes('dsh-fin-statement'))
  assert.match(readme, /GitHub/)
})

test('install-fin-close.sh dry-run prints both pinned commands', () => {
  const result = spawnSync('bash', ['install-fin-close.sh', '--profile', 'suite-test', '--dry-run'], { cwd: root, encoding: 'utf8' })
  if (result.error && result.error.code === 'ENOENT') return
  assert.equal(result.status, 0, result.stderr)
  assert.ok(result.stdout.includes(`dsh-finops-suite@${pkg.version}`), result.stdout)
  assert.ok(result.stdout.includes(finClose.addon.spec), result.stdout)
  assert.match(result.stdout, /dry run: no commands were executed/)
})

test('install-fin-close.ps1 dry-run prints both pinned commands', () => {
  const result = spawnSync('pwsh', ['-NoProfile', '-File', 'install-fin-close.ps1', '-Profile', 'suite-test', '-DryRun'], { cwd: root, encoding: 'utf8' })
  if (result.error && result.error.code === 'ENOENT') return
  assert.equal(result.status, 0, result.stderr)
  assert.ok(result.stdout.includes(`dsh-finops-suite@${pkg.version}`), result.stdout)
  assert.ok(result.stdout.includes(finClose.addon.spec), result.stdout)
  assert.match(result.stdout, /dry run: no commands were executed/)
})
