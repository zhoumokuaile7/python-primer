/* ============================================================
   应用逻辑：路由、目录、课程渲染、测验、代码运行
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const view = $("#view");
  const sideNav = $("#side-nav");
  const sideProgress = $("#side-progress");
  const sidebar = $("#sidebar");
  const scrim = $("#scrim");
  const menuBtn = $("#menu-btn");
  const topbarTitle = $("#topbar-title");
  const topbarRight = $("#topbar-right");

  /* ---------- 进度存储 ---------- */

  const KEY = "pybook.v1";
  let state = { done: [] };
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.done)) state = parsed;
    }
  } catch (e) { /* 存不了就只在本次会话里记 */ }

  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }
  const isDone = (id) => state.done.indexOf(id) !== -1;
  function toggleDone(id) {
    state.done = isDone(id) ? state.done.filter((x) => x !== id) : state.done.concat(id);
    saveState();
    renderSidebar();
    renderProgress();
  }

  /* ---------- 小工具 ---------- */

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  const KEYWORDS = new Set(("False None True and as assert async await break class continue def del elif else except " +
    "finally for from global if import in is lambda nonlocal not or pass raise return try while with yield").split(" "));
  const BUILTINS = new Set(("print len range int str float list dict set tuple enumerate zip sum min max abs round sorted " +
    "open input type isinstance map filter self super repr").split(" "));

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlight(src) {
    const re = /(#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|\b(\d+(?:\.\d+)?)\b|\b([A-Za-z_]\w*)\b/g;
    let out = "", last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += '<span class="tk-c">' + esc(m[1]) + "</span>";
      else if (m[2]) out += '<span class="tk-s">' + esc(m[2]) + "</span>";
      else if (m[3]) out += '<span class="tk-n">' + esc(m[3]) + "</span>";
      else {
        const w = m[4];
        if (KEYWORDS.has(w)) out += '<span class="tk-k">' + w + "</span>";
        else if (BUILTINS.has(w)) out += '<span class="tk-b">' + w + "</span>";
        else out += esc(w);
      }
      last = re.lastIndex;
    }
    out += esc(src.slice(last));
    return out;
  }

  /* ---------- Python 运行时 ---------- */

  const PY_VERSION = "0.26.4";
  const PY_CDN = "https://cdn.jsdelivr.net/pyodide/v" + PY_VERSION + "/full/";
  let pyPromise = null;

  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = res;
      s.onerror = () => rej(new Error("无法加载 Python 运行环境"));
      document.head.appendChild(s);
    });
  }

  function ensurePyodide() {
    if (pyPromise) return pyPromise;
    pyPromise = (async function () {
      if (!window.loadPyodide) await loadScript(PY_CDN + "pyodide.js");
      const py = await window.loadPyodide({ indexURL: PY_CDN });
      py.setStdin({ stdin: () => "" });
      return py;
    })().catch(function (err) {
      pyPromise = null;
      throw err;
    });
    return pyPromise;
  }

  function tidyError(err) {
    let text = (err && err.message) || String(err);
    const lines = text.split("\n").filter((l) => l.trim() !== "");
    const i = lines.findIndex((l) => l.indexOf("Traceback") !== -1);
    if (i > 0) lines.splice(0, i);
    // 去掉 pyodide 内部的调用栈
    return lines.filter((l) => l.indexOf("/lib/python") === -1).join("\n");
  }

  /* ---------- 代码编辑器 ---------- */

  function createEditor(code, opts) {
    const wrap = el("div", "editor");
    const bar = el("div", "editor-bar");
    const dots = el("div", "editor-dots");
    dots.innerHTML = "<i></i><i></i><i></i>";
    bar.appendChild(dots);
    bar.appendChild(el("span", "editor-lang", "python"));
    bar.appendChild(el("span", "editor-hint", "可编辑"));
    bar.appendChild(el("span", "spacer"));

    const runBtn = el("button", "run-btn");
    runBtn.type = "button";
    runBtn.innerHTML = '<span class="tri">▶</span> 运行';
    bar.appendChild(runBtn);
    wrap.appendChild(bar);

    const body = el("div", "editor-body");
    const pre = el("pre", "editor-hl");
    const codeEl = el("code");
    pre.appendChild(codeEl);

    const ta = el("textarea", "editor-input");
    ta.value = code;
    ta.spellcheck = false;
    ta.setAttribute("aria-label", "Python 代码编辑区");
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("autocomplete", "off");
    ta.setAttribute("autocorrect", "off");
    ta.rows = 1;

    body.appendChild(pre);
    body.appendChild(ta);
    wrap.appendChild(body);

    const out = el("div", "editor-out");
    out.hidden = true;
    wrap.appendChild(out);

    function sync() {
      codeEl.innerHTML = highlight(ta.value) + "\n";
    }
    sync();

    ta.addEventListener("input", sync);
    ta.addEventListener("scroll", function () {
      pre.scrollTop = ta.scrollTop;
      pre.scrollLeft = ta.scrollLeft;
    });

    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = ta.selectionStart, end = ta.selectionEnd;
        ta.setRangeText("    ", s, end, "end");
        sync();
      } else if (e.key === "Enter") {
        // 上一行以冒号结尾时自动缩进，省得新手被 IndentationError 卡住
        const s = ta.selectionStart;
        const before = ta.value.slice(0, s);
        const line = before.slice(before.lastIndexOf("\n") + 1);
        if (line.trim().endsWith(":")) {
          const indent = (line.match(/^[ \t]*/) || [""])[0];
          e.preventDefault();
          ta.setRangeText("\n" + indent + "    ", s, ta.selectionEnd, "end");
          sync();
        }
      }
    });

    function showOut(html, cls) {
      out.hidden = false;
      out.className = "editor-out" + (cls ? " " + cls : "");
      out.innerHTML = html;
    }

    async function run() {
      const source = ta.value;
      runBtn.disabled = true;
      runBtn.innerHTML = "运行中…";
      showOut('<span class="out-head">OUTPUT</span>正在准备 Python 环境，第一次运行需要下载约 10 MB…', "is-pending");

      try {
        const py = await ensurePyodide();
        let buf = "";
        py.setStdout({ batched: (s) => { buf += s + "\n"; } });
        py.setStderr({ batched: (s) => { buf += s + "\n"; } });

        let failed = false;
        try {
          await py.runPythonAsync(source);
        } catch (err) {
          failed = true;
          buf += (buf ? "\n" : "") + tidyError(err);
        }

        if (!buf.trim()) buf = "(没有输出。print 点什么试试？)";
        showOut('<span class="out-head">OUTPUT</span>' + esc(buf), failed ? "is-error" : "");
      } catch (err) {
        showOut(
          '<span class="out-head">OUTPUT</span>' +
            esc("运行环境没能加载。请检查网络连接后重试——Python 解释器需要从 CDN 下载一次。") +
            "\n\n" + esc(String((err && err.message) || err)),
          "is-error"
        );
      } finally {
        runBtn.disabled = false;
        runBtn.innerHTML = '<span class="tri">▶</span> 运行';
      }
    }

    runBtn.addEventListener("click", run);
    return wrap;
  }

  /* ---------- 目录 ---------- */

  function renderProgress() {
    const n = state.done.length;
    const total = LESSONS.length;
    const pct = Math.round((n / total) * 100);
    sideProgress.innerHTML =
      '<div class="sp-row"><span class="sp-label">学习进度</span>' +
      '<span class="sp-count">' + n + " / " + total + "</span></div>" +
      '<div class="sp-track"><div class="sp-fill" style="width:' + pct + '%"></div></div>';
  }

  function renderSidebar() {
    const current = currentLessonId();
    sideNav.innerHTML = "";
    LESSONS.forEach(function (lesson) {
      const a = el("a", "side-item");
      a.href = "#/lesson/" + lesson.id;
      if (lesson.id === current) a.classList.add("is-active");
      if (isDone(lesson.id)) a.classList.add("is-done");
      a.appendChild(el("span", "side-no", String(lesson.no).padStart(2, "0")));
      a.appendChild(el("span", "side-txt", lesson.title));
      a.appendChild(el("span", "side-done", "✓"));
      sideNav.appendChild(a);
    });
  }

  /* ---------- 首页 ---------- */

  const TERM_SEQ = [
    { c: "cmd", s: 'name = "世界"' },
    { c: "out", s: "" },
    { c: "cmd", s: 'print(f"你好，{name}！")' },
    { c: "out", s: "你好，世界！" },
    { c: "cmd", s: "print(3 ** 4)" },
    { c: "out", s: "81" }
  ];

  function playTerminal(node) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let step = 0;

    function render(full) {
      let html = "";
      let count = 0;
      for (const item of TERM_SEQ) {
        if (count >= full) break;
        count++;
        if (item.c === "cmd") html += '<span class="prompt">&gt;&gt;&gt; </span>' + esc(item.s) + "\n";
        else html += '<span class="out">' + esc(item.s) + "</span>\n";
      }
      html += '<span class="term-caret"></span>';
      node.innerHTML = html;
    }

    if (reduce) {
      render(TERM_SEQ.length);
      return;
    }

    let i = 0, ch = 0;
    function tick() {
      const item = TERM_SEQ[i];
      if (!item) { render(TERM_SEQ.length); return; }
      if (item.c === "out") {
        i++;
        render(i);
        setTimeout(tick, 420);
        return;
      }
      ch++;
      if (ch > item.s.length) {
        i++;
        ch = 0;
        render(i);
        setTimeout(tick, 300);
        return;
      }
      let html = "";
      for (let k = 0; k < i; k++) {
        const it = TERM_SEQ[k];
        if (it.c === "cmd") html += '<span class="prompt">&gt;&gt;&gt; </span>' + esc(it.s) + "\n";
        else html += '<span class="out">' + esc(it.s) + "</span>\n";
      }
      html += '<span class="prompt">&gt;&gt;&gt; </span>' + esc(item.s.slice(0, ch));
      html += '<span class="term-caret"></span>';
      node.innerHTML = html;
      setTimeout(tick, 34);
    }
    step = 0;
    tick();
  }

  function renderHome() {
    view.innerHTML = "";
    const home = el("div", "view-home");

    const hero = el("section", "hero");
    const copy = el("div", "hero-copy");
    const h1 = el("h1");
    h1.innerHTML = "把「看懂」<br>变成「写出来」";
    copy.appendChild(h1);
    copy.appendChild(el("p", null, "九节课，从变量到类。每个知识点都配了一段可以直接运行的代码——改一行，按运行，看结果。读不懂的地方，把它改坏再改回来，是最快的学法。"));

    const actions = el("div", "hero-actions");
    const nextId = (LESSONS.find((l) => !isDone(l.id)) || LESSONS[LESSONS.length - 1]).id;
    const startBtn = el("a", "btn btn-primary", state.done.length ? "继续学习" : "从第一课开始");
    startBtn.href = "#/lesson/" + nextId;
    const tocBtn = el("button", "btn btn-ghost", "先看看目录");
    tocBtn.type = "button";
    tocBtn.addEventListener("click", function () {
      const target = document.getElementById("toc");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(startBtn);
    actions.appendChild(tocBtn);
    copy.appendChild(actions);

    copy.appendChild(el("p", "hero-meta", "九节课，大约两小时。全部代码都能在浏览器里直接运行，不用安装任何东西。"));
    hero.appendChild(copy);

    const card = el("div", "term-card");
    card.setAttribute("aria-hidden", "true");
    const head = el("div", "term-head");
    head.innerHTML = '<span class="term-dot"></span><span class="term-dot"></span><span class="term-dot"></span>';
    head.appendChild(el("span", "term-title", "python 3"));
    card.appendChild(head);
    const bodyNode = el("div", "term-body");
    card.appendChild(bodyNode);
    hero.appendChild(card);
    home.appendChild(hero);

    const toc = el("section", "toc");
    toc.id = "toc";
    const tocHead = el("div", "toc-head");
    tocHead.appendChild(el("h2", null, "目录"));
    tocHead.appendChild(el("span", "toc-note", state.done.length + " / " + LESSONS.length + " 已完成"));
    toc.appendChild(tocHead);

    const list = el("ol", "toc-list");
    LESSONS.forEach(function (lesson) {
      const row = el("a", "toc-row");
      row.href = "#/lesson/" + lesson.id;
      row.appendChild(el("span", "toc-no", String(lesson.no).padStart(2, "0")));
      const main = el("div", "toc-main");
      main.appendChild(el("h3", "toc-title", lesson.title));
      main.appendChild(el("p", "toc-sum", lesson.summary));
      row.appendChild(main);
      row.appendChild(el("span", "toc-min", lesson.minutes + " 分钟"));
      const flag = el("span", "toc-flag" + (isDone(lesson.id) ? "" : " is-empty"), isDone(lesson.id) ? "已完成" : "未开始");
      row.appendChild(flag);
      const li = el("li");
      li.appendChild(row);
      list.appendChild(li);
    });
    toc.appendChild(list);

    const foot = el("div", "toc-foot");
    foot.innerHTML =
      "<strong>怎么用这个练习册：</strong>先读一遍本课的内容，遇到带「运行」按钮的代码就按一下，" +
      "然后把数字、字符串改掉再运行，看看结果怎么变。每课最后有三道小题，做完就算过关。" +
      "<br>小提示：网页里的练习区不能用 <code>input()</code>（没有键盘输入），其余代码都能正常运行。";
    toc.appendChild(foot);
    home.appendChild(toc);

    view.appendChild(home);

    renderProgress();
    playTerminal(bodyNode);
  }

  /* ---------- 课程页 ---------- */

  function renderBlock(block) {
    switch (block.t) {
      case "h2": {
        const h = el("h2", null, block.text);
        return h;
      }
      case "h3": {
        return el("h3", null, block.text);
      }
      case "p": {
        const p = el("p");
        p.innerHTML = block.text;
        return p;
      }
      case "list": {
        const ul = el("ul");
        block.items.forEach(function (item) {
          const li = el("li");
          li.innerHTML = item;
          ul.appendChild(li);
        });
        return ul;
      }
      case "code": {
        const box = el("div", "editor");
        const bar = el("div", "editor-bar");
        const dots = el("div", "editor-dots");
        dots.innerHTML = "<i></i><i></i><i></i>";
        bar.appendChild(dots);
        bar.appendChild(el("span", "editor-lang", "python"));
        box.appendChild(bar);
        const pre = el("pre", "editor-hl");
        const codeEl = el("code");
        codeEl.innerHTML = highlight(block.code) + "\n";
        pre.appendChild(codeEl);
        pre.style.position = "relative";
        box.appendChild(pre);
        return box;
      }
      case "run": {
        return createEditor(block.code);
      }
      case "note": {
        const n = el("div", "note" + (block.variant ? " is-" + block.variant : ""));
        n.appendChild(el("span", "note-tag", block.tag || "提示"));
        const body = el("span");
        body.innerHTML = block.text;
        n.appendChild(body);
        return n;
      }
      default:
        return null;
    }
  }

  function renderQuiz(lesson) {
    const quiz = el("section", "quiz");
    const head = el("div", "quiz-head");
    head.appendChild(el("h2", null, "自测"));
    const score = el("span", "quiz-score", "0 / " + lesson.quiz.length + " 答对");
    head.appendChild(score);
    quiz.appendChild(head);

    let correct = 0;

    lesson.quiz.forEach(function (item, qi) {
      const box = el("div", "q");
      const qText = el("p", "q-text");
      qText.appendChild(el("span", "q-no", String(qi + 1)));
      const qBody = el("span");
      qBody.textContent = item.q;
      qText.appendChild(qBody);
      box.appendChild(qText);

      const opts = el("div", "opts");
      const exp = el("p", "q-exp");
      exp.hidden = true;

      const letters = ["A", "B", "C", "D"];
      item.options.forEach(function (text, oi) {
        const btn = el("button", "opt");
        btn.type = "button";
        btn.appendChild(el("span", "opt-key", letters[oi]));
        btn.appendChild(el("span", "opt-txt", text));
        btn.addEventListener("click", function () {
          const buttons = Array.prototype.slice.call(opts.children);
          buttons.forEach(function (b, bi) {
            b.disabled = true;
            if (bi === item.answer) b.classList.add("is-right");
          });
          if (oi !== item.answer) {
            btn.classList.add("is-wrong");
            exp.innerHTML = "<span class=\"bad\">不对。</span> " + item.explain;
          } else {
            correct++;
            exp.innerHTML = "<strong>对了。</strong> " + item.explain;
          }
          exp.hidden = false;
          score.textContent = correct + " / " + lesson.quiz.length + " 答对";
          if (correct === lesson.quiz.length) {
            score.textContent = "全部答对";
          }
        });
        opts.appendChild(btn);
      });

      box.appendChild(opts);
      box.appendChild(exp);
      quiz.appendChild(box);
    });

    return quiz;
  }

  function renderLesson(lesson) {
    view.innerHTML = "";
    const wrap = el("div", "view-lesson");

    const head = el("header", "lesson-head");
    const kicker = el("div", "lesson-kicker");
    kicker.appendChild(el("span", null, "第 " + lesson.no + " 课"));
    kicker.appendChild(el("span", "rule"));
    kicker.appendChild(el("span", null, "约 " + lesson.minutes + " 分钟"));
    head.appendChild(kicker);
    head.appendChild(el("h1", null, lesson.title));
    head.appendChild(el("p", "lesson-lead", lesson.lead));
    wrap.appendChild(head);

    const prose = el("div", "prose");
    lesson.sections.forEach(function (block) {
      const node = renderBlock(block);
      if (node) prose.appendChild(node);
    });
    wrap.appendChild(prose);

    wrap.appendChild(renderQuiz(lesson));

    // 结尾
    const end = el("div", "lesson-end");
    const doneBtn = el("button", "btn-done" + (isDone(lesson.id) ? " is-done" : ""));
    doneBtn.type = "button";
    doneBtn.textContent = isDone(lesson.id) ? "✓ 已完成本课" : "标记本课完成";
    doneBtn.addEventListener("click", function () {
      toggleDone(lesson.id);
      const now = isDone(lesson.id);
      doneBtn.classList.toggle("is-done", now);
      doneBtn.textContent = now ? "✓ 已完成本课" : "标记本课完成";
    });
    end.appendChild(doneBtn);
    end.appendChild(el("span", "lesson-end-note", "进度保存在这台设备的浏览器里"));
    wrap.appendChild(end);

    // 上一课 / 下一课
    const idx = LESSONS.indexOf(lesson);
    const pager = el("nav", "pager");
    const prev = LESSONS[idx - 1];
    const next = LESSONS[idx + 1];
    if (prev) {
      const a = el("a");
      a.href = "#/lesson/" + prev.id;
      a.appendChild(el("span", "pager-dir", "← 上一课"));
      a.appendChild(el("span", "pager-name", prev.title));
      pager.appendChild(a);
    } else {
      pager.appendChild(el("span", "pager is-empty"));
    }
    if (next) {
      const a = el("a", "is-next");
      a.href = "#/lesson/" + next.id;
      a.appendChild(el("span", "pager-dir", "下一课 →"));
      a.appendChild(el("span", "pager-name", next.title));
      pager.appendChild(a);
    } else {
      const a = el("a", "is-next");
      a.href = "#/";
      a.appendChild(el("span", "pager-dir", "全部学完了"));
      a.appendChild(el("span", "pager-name", "回到目录"));
      pager.appendChild(a);
    }
    wrap.appendChild(pager);

    view.appendChild(wrap);

    topbarTitle.textContent = lesson.title;
    topbarRight.textContent = "第 " + lesson.no + " / " + LESSONS.length + " 课";
    renderProgress();
  }

  /* ---------- 路由 ---------- */

  function currentLessonId() {
    const m = /^#\/lesson\/([\w-]+)/.exec(location.hash);
    return m ? m[1] : null;
  }

  function route() {
    const id = currentLessonId();
    const lesson = id ? LESSONS.find((l) => l.id === id) : null;

    if (lesson) {
      renderLesson(lesson);
      document.title = lesson.title + " · Python 练习册";
    } else {
      renderHome();
      topbarTitle.textContent = "目录";
      topbarRight.textContent = "";
      document.title = "Python 练习册 · 从第一行代码开始";
    }
    renderSidebar();
    window.scrollTo(0, 0);
    closeDrawer();

    // 让键盘用户和读屏软件知道页面变了
    view.setAttribute("tabindex", "-1");
    view.focus({ preventScroll: true });
  }

  /* ---------- 移动端抽屉 ---------- */

  function openDrawer() {
    sidebar.classList.add("is-open");
    scrim.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    sidebar.classList.remove("is-open");
    scrim.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }
  menuBtn.addEventListener("click", function () {
    if (sidebar.classList.contains("is-open")) closeDrawer();
    else openDrawer();
  });
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  window.addEventListener("hashchange", route);
  route();
})();
