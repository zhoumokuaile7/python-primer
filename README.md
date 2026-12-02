# Python 练习册

一个纯静态的 Python 入门学习网站：九节课、可运行的代码练习区、课后自测、学习进度记录。

## 打开方式

直接双击 `index.html` 就能用（代码运行需要联网：第一次点「运行」时会从 CDN 下载 Python 解释器，约 10 MB，之后走缓存）。

如果浏览器限制本地文件，也可以用命令行起一个服务：

```bash
python3 -m http.server 8000
```

然后打开 <http://localhost:8000>。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面骨架 |
| `styles.css` | 全部样式（纸张质感、排版、深色代码区） |
| `content.js` | 课程正文、例题、测验题库 |
| `app.js` | 路由、目录、测验判分、编辑器与 Python 运行 |

## 加一节课

在 `content.js` 的 `LESSONS` 数组末尾追加一个对象即可，侧边栏、目录、上下课切换都会自动更新：

```js
{
  id: "my-lesson",        // 用于网址 #/lesson/my-lesson
  no: 10,                 // 序号
  title: "课名",
  minutes: 12,
  summary: "目录里的一句话简介",
  lead: "课程页开头的导语",
  sections: [ /* p / h2 / h3 / list / code / run / note */ ],
  quiz: [ { q: "题目", options: ["A", "B", "C", "D"], answer: 1, explain: "解析" } ]
}
```

## 说明

- 学习进度存在浏览器的 localStorage（键名 `pybook.v1`），换浏览器或清缓存会重置。
- 练习区不支持 `input()`，其余代码照常运行。
