import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import postcss from 'postcss'
import nesting from 'postcss-nesting'

async function styles(file: string) {
  const source = await readFile(new URL('../' + file, import.meta.url), 'utf8')
  const { root } = await postcss([nesting()]).process(source, { from: file })

  return root
}

test('Сетка задаёт шаг между рядами и переходит на одну колонку до 760 px', async () => {
  const root = await styles('feed.pcss')
  const columns: string[] = []
  const gaps: string[] = []

  root.walkRules('#feed .grid', rule => {
    rule.walkDecls('gap', decl => { gaps.push(decl.value) })
    rule.walkDecls('grid-template-columns', decl => {
      const media = rule.parent?.type === 'atrule' ? rule.parent.params : 'base'

      columns.push(media + ': ' + decl.value)
    })
  })
  assert.deepEqual(gaps, ['20px'])
  assert.deepEqual(columns, ['base: repeat(3, 1fr)', '(max-width: 760px): 1fr'])
})

test('На узком экране вводный блок располагает текст и рисунок по вертикали', async () => {
  const root = await styles('hero.pcss')
  const directions: string[] = []

  root.walkAtRules('media', media => {
    if (media.params === '(max-width: 760px)') {
      media.walkRules('.hero', rule => {
        rule.walkDecls('flex-direction', decl => { directions.push(decl.value) })
      })
    }
  })
  assert.deepEqual(directions, ['column'])
})

test('Шапка разводит логотип и переключатель по краям', async () => {
  const root = await styles('header.pcss')
  const layout: Record<string, string> = {}

  root.walkRules('header', rule => {
    rule.walkDecls(decl => { layout[decl.prop] = decl.value })
  })
  assert.equal(layout.display, 'flex')
  assert.equal(layout['justify-content'], 'space-between')
})
