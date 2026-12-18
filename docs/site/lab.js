(() => {
  const root = document.querySelector('#lab')
  const el = id => root.querySelector('#' + id)
  const say = text => { el('feedback').textContent = text }
  function choose(id, callback) {
    const buttons = [...el(id).querySelectorAll('button')]
    buttons.forEach((b,i) => b.onclick = () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(b === item)))
      callback(i)
    })
  }
  const notes = [
    ['内连接','每一对符合连接条件的记录都会输出一行。左表的 A 在右表有三次匹配，因此得到三行。'],
    ['单号','要让每单只有一行，可先按单号汇总右表，再连接。先确认目标粒度，避免误删合法明细。'],
    ['排序','升序和降序决定显示顺序。']
  ]
  const query = '按单号做内连接'
  const results = notes.filter(([word]) => query.includes(word))
  let mode = 0
  function lesson(i) {
    mode = i
    el('profile').textContent = i ? '先明确目标，再选择处理方法。' : '把 A 分别连到明细 ①、②、③。'
    el('quiz').innerHTML = i ? '<p>希望每单一行，先做什么？</p><button>调整顺序</button><button>按单号汇总明细</button>' : '<p>会输出几行？</p><button>1 行</button><button>3 行</button>'
    el('sources').replaceChildren()
    say('选出你的判断，再看原文。')
    choose('quiz', j => {
      say((j ? '正确。' : '再核对一下。') + (i ? '排序不会改变行数。' : '每次匹配都产生一行。'))
      el('sources').innerHTML = '<button id="cite">查看依据 [' + (i+1) + ']</button><p>本地检索 · 命中 ' + results.length + ' 段</p>'
      results.forEach(([word,body],k) => {
        const entry = document.createElement('details')
        entry.innerHTML = '<summary>['+(k+1)+'] '+word+'</summary><p>'+body+'</p>'
        el('sources').append(entry)
      })
      el('cite').onclick = () => {
        const target = el('sources').querySelectorAll('details')[mode]
        target.open = true
        target.querySelector('summary').focus()
        target.scrollIntoView({block:'center'})
      }
    })
  }
  const key = 'zhiwei.demo.style'
  choose('styles',lesson)
  let initial = 0
  try { initial = Number(localStorage.getItem(key) === '1') } catch {}
  el('styles').children[initial].click()
  function persist(save) {
    try {
      if (save) localStorage.setItem(key,String(mode))
      else localStorage.removeItem(key)
      el('saved').textContent = save ? '已记住当前选择。' : '已清除，下次恢复默认。'
    } catch { el('saved').textContent = '存储不可用，仍可在本页练习。' }
  }
  el('remember').onclick = () => persist(true)
  el('forget').onclick = () => persist(false)
})()
