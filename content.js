/* 课程内容。每个 section 的 t 取值：p 段落 / h2 h3 标题 / list 列表 / code 只读代码 / run 可运行代码 / note 提示块 */

const LESSONS = [
  {
    id: "variables",
    no: 1,
    title: "变量与数据类型",
    minutes: 12,
    summary: "给值起名字，认识 int、float、str、bool 四种类型。",
    lead: "程序从保存数据开始。这一课我们把数据放进变量里，看看 Python 怎么区分它们的类型。",
    sections: [
      { t: "p", text: "变量是给一个值起的名字。写 <code>name = \"小明\"</code>，意思是把右边的值交给左边的名字，之后随时可以用这个名字把值取回来。" },
      { t: "code", code: `name = "小明"
age = 18
height = 1.75
is_student = True

print(name, age)` },
      { t: "note", variant: "warn", tag: "容易混淆", text: "<code>=</code> 是赋值，不是数学里的「等于」。判断两个值是否相等要用 <code>==</code>，我们在第四课会用到。" },
      { t: "h2", text: "四种最常用的类型" },
      { t: "p", text: "Python 里每个值都有自己的类型，类型决定了这个值能做什么。入门阶段先认识这四种：" },
      { t: "list", items: [
        "<strong>int</strong> 整数：<code>1</code>、<code>42</code>、<code>-7</code>",
        "<strong>float</strong> 小数：<code>1.75</code>、<code>0.5</code>、<code>3.0</code>",
        "<strong>str</strong> 字符串：用引号包起来的一串文字",
        "<strong>bool</strong> 布尔值：只有 <code>True</code> 和 <code>False</code> 两个值，注意首字母大写"
      ]},
      { t: "p", text: "用 <code>type()</code> 可以随时问一个值到底是什么类型：" },
      { t: "code", code: `print(type(18))      # <class 'int'>
print(type(1.75))    # <class 'float'>
print(type("你好"))  # <class 'str'>
print(type(True))    # <class 'bool'>` },
      { t: "p", text: "<code>#</code> 后面是注释，Python 会忽略它。注释是写给人看的，用来解释这段代码在做什么。" },
      { t: "h2", text: "变量名怎么起" },
      { t: "p", text: "变量名用小写字母和下划线，单词之间用 <code>_</code> 连接，这种风格叫 snake_case。名字要有意义——<code>price</code> 比 <code>a</code> 好，<code>user_age</code> 比 <code>x</code> 好。" },
      { t: "p", text: "三条硬性规则：不能以数字开头、不能包含空格或减号、不能用 <code>if</code> <code>for</code> <code>class</code> 这类关键字。" },
      { t: "h2", text: "类型可以变" },
      { t: "p", text: "Python 是动态类型语言：同一个名字可以先指向整数，再指向字符串，不需要提前声明类型。" },
      { t: "code", code: `x = 1
print(x)

x = "现在变成了一句话"
print(x)` },
      { t: "h2", text: "一次给多个变量赋值" },
      { t: "p", text: "逗号分隔可以一次赋多个值。这在交换两个变量时特别方便，不需要第三个临时变量：" },
      { t: "code", code: `a, b = 1, 2
print(a, b)

a, b = b, a
print(a, b)   # 1 2 变成了 2 1` },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "下面这段代码把三个变量打印出来。把值改成你自己的信息，按「运行」看看结果：" },
      { t: "run", code: `name = "小雨"
age = 19
likes_coffee = True

print("名字：", name)
print("年龄：", age)
print("喜欢咖啡：", likes_coffee)
print("age 的类型是", type(age))` }
    ],
    quiz: [
      {
        q: "下面哪个变量名是合法的？",
        options: ["2name", "user_age", "my-name", "for"],
        answer: 1,
        explain: "变量名不能以数字开头（2name 错），不能含减号（my-name 错），不能用关键字（for 错）。user_age 符合 snake_case。"
      },
      {
        q: "type(3.0) 的结果是什么？",
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
        answer: 1,
        explain: "带小数点的数字是 float，即使小数部分是 0。3 才是 int。"
      },
      {
        q: "x = 5 这一行在做什么？",
        options: ["判断 x 是否等于 5", "把 5 赋给 x", "比较 x 和 5 的大小", "声明 x 只能存整数"],
        answer: 1,
        explain: "单个等号是赋值。判断相等用 ==，那是一个会产生 True 或 False 的表达式。"
      }
    ]
  },

  {
    id: "strings",
    no: 2,
    title: "字符串",
    minutes: 14,
    summary: "引号、拼接、f-string，以及最常用的字符串方法。",
    lead: "文字是程序里出现最多的东西。学会处理字符串，你就能做名片、日志、提示语这些看得见的东西。",
    sections: [
      { t: "p", text: "字符串就是一串文字，用引号包起来。单引号和双引号都可以，效果完全一样；三个引号可以写多行。" },
      { t: "code", code: `a = '单引号'
b = "双引号"
c = """三个引号
可以写好几行"""

print(a, b)
print(c)` },
      { t: "h2", text: "用 f-string 拼字符串" },
      { t: "p", text: "这是一定要学会的写法。在字符串前面加 <code>f</code>，然后用花括号把变量放进去，Python 会自动替换成变量的值。" },
      { t: "code", code: `name = "小雨"
age = 19

print(f"我叫{name}，今年{age}岁。")` },
      { t: "p", text: "花括号里也可以放表达式，不只是变量名：" },
      { t: "code", code: `price = 39.9
count = 3
print(f"总价：{price * count} 元")` },
      { t: "note", variant: "tip", tag: "推荐", text: "不要在代码里用 <code>+</code> 拼一长串字符串，容易漏空格，类型不匹配还会报错。f-string 更清楚、更快。" },
      { t: "h2", text: "常用的字符串方法" },
      { t: "list", items: [
        "<code>.upper()</code> <code>.lower()</code> — 转成大写 / 小写",
        "<code>.strip()</code> — 去掉首尾的空白字符",
        "<code>.replace(a, b)</code> — 把 a 全部换成 b",
        "<code>.split(sep)</code> — 按分隔符切成列表",
        "<code>.startswith(x)</code> — 是否以 x 开头",
        "<code>len(s)</code> — 长度，这是函数不是方法"
      ]},
      { t: "p", text: "方法不会改变原来的字符串，而是返回一个新的字符串。要接住返回值才有效果：" },
      { t: "code", code: `title = "  python 入门  "
clean = title.strip()
print(f"[{clean}]")

print(clean.upper())
print(clean.replace("入门", "进阶"))
print("a,b,c".split(","))` },
      { t: "h2", text: "索引与切片" },
      { t: "p", text: "字符串里每个字符都有编号，从 0 开始。负数表示从末尾倒数，<code>-1</code> 就是最后一个字符。" },
      { t: "code", code: `s = "Python"
print(s[0])     # P
print(s[-1])    # n
print(s[0:3])   # Pyt  左闭右开
print(s[2:])    # thon
print(s[:2])    # Py` },
      { t: "p", text: "切片写成 <code>[起点:终点]</code>，包含起点、不包含终点。省略起点就是从头开始，省略终点就是一直到末尾。" },
      { t: "note", variant: "warn", tag: "注意", text: "字符串是<strong>不可变</strong>的。写 <code>s[0] = \"J\"</code> 会报错，只能构造一个新字符串来替换它。" },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "试着把这个名片改成你自己的，再给它加上一行手机号：" },
      { t: "run", code: `name = "小雨"
city = "杭州"
job = "产品经理"

card = f"""
------------------
  姓名：{name}
  城市：{city}
  职业：{job}
------------------
"""
print(card.strip())
print("名片总长度：", len(card.strip()))` }
    ],
    quiz: [
      {
        q: "name = \"小雨\"，想打印「你好，小雨」，哪种写法是对的？",
        options: ["print(\"你好，name\")", "print(f\"你好，{name}\")", "print(\"你好，\" + name)", "B 和 C 都对"],
        answer: 3,
        explain: "f-string 和用 + 拼接都能得到正确结果。第一种会把 name 当成普通文字原样打印出来。"
      },
      {
        q: "\"Python\"[1:4] 的结果是？",
        options: ["Pyt", "yth", "ytho", "tho"],
        answer: 1,
        explain: "切片左闭右开：取下标 1、2、3 三个字符，也就是 y、t、h。"
      },
      {
        q: "下面哪一句会报错？",
        options: ["s = \"abc\".upper()", "s = \"abc\"[0]", "s = \"abc\"; s[0] = \"x\"", "s = \"abc\".replace(\"a\", \"x\")"],
        answer: 2,
        explain: "字符串不可变，不能通过下标直接修改其中某个字符。要改只能生成一个新字符串。"
      }
    ]
  },

  {
    id: "numbers",
    no: 3,
    title: "数字与运算符",
    minutes: 12,
    summary: "四则运算、整除与取余、优先级，还有浮点数的小陷阱。",
    lead: "数字看起来最简单，但整数的除法和小数点后的误差，是新手最先踩到的两个坑。",
    sections: [
      { t: "p", text: "Python 里的运算符和数学课上差不多，但有几个需要单独记：" },
      { t: "list", items: [
        "<code>+</code> <code>-</code> <code>*</code> 加减乘",
        "<code>/</code> 除法，结果一定是小数：<code>7 / 2</code> 得到 <code>3.5</code>",
        "<code>//</code> 整除，向下取整：<code>7 // 2</code> 得到 <code>3</code>",
        "<code>%</code> 取余数：<code>7 % 2</code> 得到 <code>1</code>",
        "<code>**</code> 乘方：<code>2 ** 10</code> 得到 <code>1024</code>"
      ]},
      { t: "code", code: `print(7 / 2)    # 3.5
print(7 // 2)   # 3
print(7 % 2)    # 1
print(2 ** 10)  # 1024` },
      { t: "note", variant: "tip", tag: "小技巧", text: "取余 <code>%</code> 最常用的场景是判断奇偶：<code>n % 2 == 0</code> 就是偶数。也可以用它判断能否被某个数整除。" },
      { t: "h2", text: "运算优先级" },
      { t: "p", text: "和数学一样，先乘除后加减，括号最优先。不确定的时候就直接加括号，可读性永远比省两个字符重要。" },
      { t: "code", code: `print(2 + 3 * 4)      # 14
print((2 + 3) * 4)    # 20
print(-2 ** 2)        # -4  乘方优先于负号` },
      { t: "h2", text: "浮点数的小陷阱" },
      { t: "p", text: "计算机用二进制存储小数，某些十进制小数存不精确。所以会出现这种情况：" },
      { t: "code", code: `print(0.1 + 0.2)          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)   # False` },
      { t: "p", text: "这不是 Python 的 bug，所有语言都这样。处理金额时通常用 <code>round()</code> 保留位数，或者直接用整数存「分」。" },
      { t: "code", code: `print(round(0.1 + 0.2, 2))   # 0.3
print(round(3.14159, 2))     # 3.14` },
      { t: "h2", text: "复合赋值" },
      { t: "p", text: "<code>x = x + 1</code> 可以简写成 <code>x += 1</code>。<code>-=</code> <code>*=</code> <code>/=</code> 同理：" },
      { t: "code", code: `count = 0
count += 1
count += 1
print(count)      # 2

price = 100
price *= 0.8
print(price)      # 80.0` },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "用身高体重算 BMI：体重（公斤）除以身高（米）的平方。改一改数字，再试试保留两位小数：" },
      { t: "run", code: `weight = 62      # 公斤
height = 1.72    # 米

bmi = weight / (height ** 2)
print(f"BMI = {bmi}")
print(f"保留一位小数：{round(bmi, 1)}")

# 试试看：判断能否被 2 整除
print(62 % 2)` }
    ],
    quiz: [
      {
        q: "9 // 2 的结果是？",
        options: ["4.5", "4", "5", "1"],
        answer: 1,
        explain: "// 是整除，向下取整。9 / 2 得到 4.5，取整后是 4。"
      },
      {
        q: "怎么判断变量 n 是偶数？",
        options: ["n / 2 == 0", "n % 2 == 0", "n // 2 == 0", "n ** 2 == 0"],
        answer: 1,
        explain: "n 除以 2 的余数为 0，说明能被 2 整除，也就是偶数。"
      },
      {
        q: "0.1 + 0.2 == 0.3 为什么是 False？",
        options: ["Python 有 bug", "需要用 == 之外的运算符", "二进制无法精确表示这些小数", "必须先转成字符串"],
        answer: 2,
        explain: "0.1 和 0.2 在二进制下是无限循环小数，只能近似存储，相加后得到 0.30000000000000004。"
      }
    ]
  },

  {
    id: "conditions",
    no: 4,
    title: "条件判断",
    minutes: 14,
    summary: "if / elif / else，比较运算符，以及缩进这件事。",
    lead: "程序要会做选择。这一课让代码根据不同的情况，走不同的分支。",
    sections: [
      { t: "p", text: "<code>if</code> 后面接一个能算出 <code>True</code> 或 <code>False</code> 的表达式，条件成立就执行下面缩进的代码。" },
      { t: "code", code: `age = 20

if age >= 18:
    print("已成年")
    print("可以考驾照了")` },
      { t: "note", variant: "warn", tag: "语法重点", text: "条件后面必须有冒号 <code>:</code>，下一行必须<strong>缩进 4 个空格</strong>。缩进在 Python 里是语法的一部分，不是排版。" },
      { t: "h2", text: "比较运算符" },
      { t: "list", items: [
        "<code>==</code> 等于　<code>!=</code> 不等于",
        "<code>&gt;</code> 大于　<code>&lt;</code> 小于",
        "<code>&gt;=</code> 大于等于　<code>&lt;=</code> 小于等于",
        "<code>in</code> 是否包含：<code>\"a\" in \"cat\"</code> 是 True"
      ]},
      { t: "h2", text: "两个以上分支：elif" },
      { t: "p", text: "<code>elif</code> 是 else if 的缩写。程序从上往下判断，遇到第一个成立的条件就执行，后面的直接跳过。" },
      { t: "code", code: `score = 78

if score >= 90:
    level = "优秀"
elif score >= 80:
    level = "良好"
elif score >= 60:
    level = "及格"
else:
    level = "不及格"

print(level)` },
      { t: "note", variant: "tip", tag: "顺序很重要", text: "如果把 <code>score >= 60</code> 放在最前面，那么 78 分和 95 分都会被判成「及格」。范围窄的条件要写在前面。" },
      { t: "h2", text: "组合条件" },
      { t: "p", text: "用 <code>and</code>（并且）、<code>or</code>（或者）、<code>not</code>（取反）把多个条件连起来：" },
      { t: "code", code: `age = 20
has_ticket = True

if age >= 18 and has_ticket:
    print("可以入场")

if age < 18 or not has_ticket:
    print("不能入场")` },
      { t: "p", text: "条件表达式也可以直接写在别的表达式里，这叫三元表达式：" },
      { t: "code", code: `age = 16
status = "成年" if age >= 18 else "未成年"
print(status)` },
      { t: "h2", text: "哪些值算「假」" },
      { t: "p", text: "条件不一定非要是比较表达式。以下这些值在条件里都等于假：<code>False</code>、<code>0</code>、<code>0.0</code>、<code>\"\"</code>（空字符串）、<code>[]</code>（空列表）、<code>None</code>。其余的几乎都是真。" },
      { t: "code", code: `name = ""
if not name:
    print("还没有填名字")

items = []
if items:
    print("购物车里有东西")
else:
    print("购物车是空的")` },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "先判断 BMI 属于哪个区间，再把年龄条件加上去试试：" },
      { t: "run", code: `bmi = 21.5

if bmi < 18.5:
    print("偏瘦")
elif bmi < 24:
    print("正常")
elif bmi < 28:
    print("偏胖")
else:
    print("肥胖")` }
    ],
    quiz: [
      {
        q: "if 语句下面的代码必须怎么处理？",
        options: ["写在花括号里", "缩进四个空格", "以分号结尾", "不需要任何处理"],
        answer: 1,
        explain: "Python 用缩进表示代码块，通常是 4 个空格。这是语法要求，漏掉会报 IndentationError。"
      },
      {
        q: "score = 85，依次判断 >= 60、>= 80、>= 90，会输出什么？",
        options: ["及格", "良好", "优秀", "三个都输出"],
        answer: 1,
        explain: "从上往下，第一个成立的是 >= 80，执行后其余分支直接跳过。"
      },
      {
        q: "下面哪个值在 if 里会被当作假？",
        options: ["\"False\"", "0", "[1, 2]", "-1"],
        answer: 1,
        explain: "数字 0 是假。字符串 \"False\" 是非空字符串，是真；非空列表是真；-1 也是真。"
      }
    ]
  },

  {
    id: "loops",
    no: 5,
    title: "循环",
    minutes: 16,
    summary: "for 与 range，while，以及 break 和 continue。",
    lead: "重复的事情交给循环。这一课之后，你就不用再复制粘贴十行一样的代码了。",
    sections: [
      { t: "p", text: "<code>for</code> 用来遍历一个序列：对列表里的每一项、或者一段数字范围，各执行一次。" },
      { t: "code", code: `for i in range(5):
    print(i)` },
      { t: "p", text: "<code>range(5)</code> 产生 0、1、2、3、4——<strong>从 0 开始，不含 5</strong>。和切片一样是左闭右开。" },
      { t: "h2", text: "range 的三种写法" },
      { t: "list", items: [
        "<code>range(5)</code> → 0, 1, 2, 3, 4",
        "<code>range(1, 6)</code> → 1, 2, 3, 4, 5",
        "<code>range(0, 10, 2)</code> → 0, 2, 4, 6, 8（第三个参数是步长）",
        "<code>range(5, 0, -1)</code> → 5, 4, 3, 2, 1（倒着来）"
      ]},
      { t: "code", code: `total = 0
for i in range(1, 11):
    total += i
print("1 到 10 的和是", total)` },
      { t: "h2", text: "遍历列表" },
      { t: "p", text: "直接 for 一个列表，变量拿到的就是每一项的值，比用下标更清楚：" },
      { t: "code", code: `fruits = ["苹果", "香蕉", "橙子"]

for fruit in fruits:
    print("我喜欢吃", fruit)` },
      { t: "p", text: "如果需要同时拿到序号，用 <code>enumerate()</code>：" },
      { t: "code", code: `for i, fruit in enumerate(fruits, start=1):
    print(f"{i}. {fruit}")` },
      { t: "h2", text: "while：条件为真就一直转" },
      { t: "p", text: "for 适合「知道要循环多少次」，while 适合「不知道多少次，直到某个条件变化」。" },
      { t: "code", code: `count = 3
while count > 0:
    print("倒计时", count)
    count -= 1
print("发射！")` },
      { t: "note", variant: "warn", tag: "小心死循环", text: "while 的循环体里必须有让条件最终变成假的语句（上面是 <code>count -= 1</code>）。忘了写，程序会一直转下去。" },
      { t: "h2", text: "break 和 continue" },
      { t: "p", text: "<code>break</code> 立刻跳出整个循环；<code>continue</code> 跳过本次剩下的代码，直接进入下一次。" },
      { t: "code", code: `for i in range(1, 11):
    if i == 4:
        continue      # 跳过 4
    if i == 8:
        break         # 到 8 就停
    print(i)

# 输出：1 2 3 5 6 7` },
      { t: "h2", text: "嵌套循环" },
      { t: "p", text: "循环里面还可以再写循环。外层每走一步，内层就要完整走一遍：" },
      { t: "code", code: `for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=" ")
    print()   # 换行` },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "改一改范围，试试打印 9×9 乘法表——把内层范围改成 <code>range(1, i + 1)</code> 看看会发生什么：" },
      { t: "run", code: `for i in range(1, 6):
    for j in range(1, i + 1):
        print(f"{j}x{i}={i*j}", end="  ")
    print()` }
    ],
    quiz: [
      {
        q: "range(2, 8) 会产生哪些数字？",
        options: ["2 到 8 共 7 个", "2 到 7 共 6 个", "0 到 8 共 9 个", "2 到 9 共 8 个"],
        answer: 1,
        explain: "range 左闭右开：从 2 开始，到 8 之前结束，也就是 2,3,4,5,6,7。"
      },
      {
        q: "for i in range(10)，怎么让循环在 i 等于 5 时提前结束？",
        options: ["continue", "break", "return", "pass"],
        answer: 1,
        explain: "break 跳出整个循环。continue 只是跳过本次，后面的数字还会继续循环。"
      },
      {
        q: "while 循环最需要小心什么？",
        options: ["缩进必须空格", "条件最终要能变成假", "必须配合 range 使用", "循环体不能超过 10 行"],
        answer: 1,
        explain: "如果条件永远为真，循环就不会结束，程序卡死。循环体里要有改变条件的语句。"
      }
    ]
  },

  {
    id: "collections",
    no: 6,
    title: "列表与字典",
    minutes: 18,
    summary: "list 的增删改查与排序，dict 的键值对和 get。",
    lead: "一个变量只能存一个值。列表能存一串，字典能让每个值都有一个名字。这两种结构会跟着你写很久很久的代码。",
    sections: [
      { t: "p", text: "列表用方括号写，元素之间用逗号隔开，什么类型都能放，也能混着放。" },
      { t: "code", code: `scores = [88, 92, 76, 95]

print(scores[0])    # 88
print(scores[-1])   # 95
print(len(scores))  # 4` },
      { t: "h2", text: "增删改" },
      { t: "list", items: [
        "<code>.append(x)</code> — 末尾加一个",
        "<code>.insert(0, x)</code> — 指定位置插入",
        "<code>.remove(x)</code> — 删掉第一个等于 x 的元素",
        "<code>.pop()</code> — 弹出末尾；<code>.pop(0)</code> 弹出指定位置",
        "<code>.sort()</code> — 原地排序；<code>sorted(lst)</code> 返回新列表"
      ]},
      { t: "code", code: `todos = ["买牛奶", "交电费"]
todos.append("取快递")
todos.insert(0, "预约体检")
print(todos)

todos.remove("交电费")
last = todos.pop()
print(todos, "| 弹出的是", last)` },
      { t: "p", text: "和字符串不同，列表是<strong>可变</strong>的，可以直接改某一项：" },
      { t: "code", code: `scores = [88, 92, 76]
scores[0] = 90
scores.sort(reverse=True)
print(scores)         # [92, 90, 76]

print(sum(scores) / len(scores))
print(max(scores), min(scores))` },
      { t: "note", variant: "tip", tag: "常用", text: "判断某个值在不在列表里，用 <code>in</code>：<code>\"买牛奶\" in todos</code> 返回 True 或 False，比写循环去找快得多。" },
      { t: "h2", text: "列表推导式" },
      { t: "p", text: "把「遍历 + 筛选 + 转换」压缩成一行。第一次看不懂没关系，只要记住它的读法：<em>「对每个元素做什么，只保留满足条件的」</em>。" },
      { t: "code", code: `nums = [1, 2, 3, 4, 5, 6]

squares = [n * n for n in nums]
print(squares)                    # [1, 4, 9, 16, 25, 36]

evens = [n for n in nums if n % 2 == 0]
print(evens)                      # [2, 4, 6]` },
      { t: "h2", text: "字典：带名字的容器" },
      { t: "p", text: "字典用花括号，存的是一对一对的「键: 值」。想取数据时用键，而不是位置——所以不用记住顺序。" },
      { t: "code", code: `user = {
    "name": "小雨",
    "age": 19,
    "city": "杭州",
}

print(user["name"])
print(user["city"])` },
      { t: "p", text: "直接用方括号取一个不存在的键会报错 <code>KeyError</code>。更安全的写法是用 <code>.get()</code>，取不到时返回 <code>None</code> 或者你给的默认值：" },
      { t: "code", code: `print(user.get("email"))            # None
print(user.get("email", "未填写"))   # 未填写` },
      { t: "h2", text: "增加、修改与遍历" },
      { t: "code", code: `user["email"] = "yu@example.com"   # 不存在就是新增
user["age"] = 20                     # 存在就是修改
del user["city"]

for key, value in user.items():
    print(f"{key}: {value}")

print(list(user.keys()))
print(list(user.values()))` },
      { t: "p", text: "两种结构可以互相嵌套，这在真实数据里非常常见，比如一份订单：" },
      { t: "code", code: `order = {
    "id": 1024,
    "items": [
        {"name": "键盘", "price": 299, "qty": 1},
        {"name": "鼠标", "price": 129, "qty": 2},
    ],
}

total = 0
for item in order["items"]:
    total += item["price"] * item["qty"]
print("合计：", total)` },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "用字典做一个小型的词频统计，再试试按出现次数排序打印：" },
      { t: "run", code: `sentence = "apple banana apple cherry banana apple"
words = sentence.split(" ")

counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

print(counts)

for word, n in sorted(counts.items(), key=lambda kv: kv[1], reverse=True):
    print(f"{word}: {n}")` }
    ],
    quiz: [
      {
        q: "往列表末尾添加一个元素，用哪个方法？",
        options: ["insert", "append", "push", "add"],
        answer: 1,
        explain: "append 加到末尾。insert 需要指定位置。push 和 add 不是列表的方法。"
      },
      {
        q: "user = {\"name\": \"小雨\"}，user.get(\"age\", 0) 返回什么？",
        options: ["报 KeyError", "None", "0", "\"age\""],
        answer: 2,
        explain: "get 取不到键时返回第二个参数作为默认值，这里是 0。不写默认值才返回 None。"
      },
      {
        q: "[n * 2 for n in [1, 2, 3] if n > 1] 的结果是？",
        options: ["[2, 4, 6]", "[4, 6]", "[2, 4]", "[1, 2, 3]"],
        answer: 1,
        explain: "先筛选出大于 1 的 2 和 3，再各乘 2，得到 [4, 6]。"
      }
    ]
  },

  {
    id: "functions",
    no: 7,
    title: "函数",
    minutes: 16,
    summary: "def、参数、返回值，把一段逻辑打包成一个名字。",
    lead: "当你发现自己在复制粘贴同一段代码，就该把它写成函数了。",
    sections: [
      { t: "p", text: "函数是一段有名字的代码。定义用 <code>def</code>，调用时写名字加括号。" },
      { t: "code", code: `def greet():
    print("你好，欢迎回来")

greet()
greet()` },
      { t: "h2", text: "带参数的函数" },
      { t: "p", text: "参数让函数每次可以做不同的事。括号里写参数名，调用时传进去值。" },
      { t: "code", code: `def greet(name):
    print(f"你好，{name}")

greet("小雨")
greet("阿杰")` },
      { t: "h2", text: "返回值：用 return" },
      { t: "p", text: "<code>print</code> 是把东西显示出来，<code>return</code> 是把结果交回给调用者。这两个别搞混。" },
      { t: "code", code: `def add(a, b):
    return a + b

result = add(3, 4)
print(result * 2)    # 14，因为 result 拿到了 7` },
      { t: "note", variant: "warn", tag: "常见错误", text: "函数里只 <code>print</code> 不 <code>return</code>，调用者拿到的是 <code>None</code>。想继续用这个值，就必须 return。" },
      { t: "h2", text: "默认参数与关键字参数" },
      { t: "p", text: "给参数一个默认值，调用时就可以不传。带默认值的参数必须放在后面。" },
      { t: "code", code: `def greet(name, greeting="你好"):
    return f"{greeting}，{name}"

print(greet("小雨"))
print(greet("小雨", "早上好"))
print(greet("小雨", greeting="晚上好"))   # 按名字传参` },
      { t: "h2", text: "作用域：函数里面的变量外面看不见" },
      { t: "code", code: `def calc():
    temp = 100      # 局部变量
    return temp

calc()
# print(temp)     # 这一行会报 NameError` },
      { t: "p", text: "函数内部新建的变量属于函数自己，函数执行完就消失了。想让值活下来，就用 return 把它交出去。" },
      { t: "h2", text: "一个稍微完整点的例子" },
      { t: "p", text: "把「判断成绩等级」写成函数，之后不管有多少学生，都只需要调用一次：" },
      { t: "code", code: `def grade(score):
    """根据分数返回等级。"""
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 60:
        return "C"
    return "D"

for s in [95, 83, 72, 45]:
    print(s, "->", grade(s))` },
      { t: "p", text: "函数体第一行的三引号字符串叫 docstring，用来说明这个函数做什么。写一句好话，三个月后的你会感谢自己。" },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "补完 <code>describe</code> 函数，让它返回一句描述，然后打印出来：" },
      { t: "run", code: `def describe(name, age):
    # 在这里用 return 返回一句话
    return f"{name}今年{age}岁"


print(describe("小雨", 19))
print(describe("阿杰", 27))` }
    ],
    quiz: [
      {
        q: "print 和 return 的区别是？",
        options: ["没有区别", "print 显示结果，return 把值交给调用者", "return 只能在类里用", "print 会返回值"],
        answer: 1,
        explain: "print 是输出给人看，函数本身仍然返回 None。return 的值才能被赋值给变量、继续参与计算。"
      },
      {
        q: "def f(a, b=2) 的调用中，哪个是错的？",
        options: ["f(1)", "f(1, 3)", "f(1, b=3)", "f()"],
        answer: 3,
        explain: "a 没有默认值，必须传。f() 会报缺少参数的错误。"
      },
      {
        q: "函数里定义的变量 temp，函数外面能直接用吗？",
        options: ["可以", "不可以，报 NameError", "可以，但值等于 0", "取决于变量类型"],
        answer: 1,
        explain: "函数内部的是局部变量，只在函数执行期间存在，外面访问会报 NameError。"
      }
    ]
  },

  {
    id: "errors",
    no: 8,
    title: "模块与异常",
    minutes: 14,
    summary: "用标准库少写代码，用 try / except 接住会出错的地方。",
    lead: "一个人写不完所有功能，导入别人写好的模块就行。而意外总会发生，异常处理让你决定出错之后怎么办。",
    sections: [
      { t: "p", text: "Python 自带一个很大的标准库，导入就能用，不需要额外安装。最常用的几个：" },
      { t: "code", code: `import math
import random
from datetime import date

print(math.sqrt(16))        # 4.0
print(math.pi)              # 3.141592653589793
print(random.randint(1, 6)) # 1 到 6 的随机整数
print(date.today())` },
      { t: "p", text: "三种导入写法：" },
      { t: "list", items: [
        "<code>import math</code> — 之后用 <code>math.sqrt()</code>",
        "<code>from math import sqrt</code> — 之后直接写 <code>sqrt()</code>",
        "<code>import numpy as np</code> — 起个别名（标准库不常用，第三方库常见）"
      ]},
      { t: "note", variant: "tip", tag: "别忘了", text: "导入语句写在文件最上面。偷偷在函数中间 import，会让别人很难找到依赖。" },
      { t: "h2", text: "程序出错了会怎样" },
      { t: "p", text: "运行出错时 Python 会抛出一个异常，并打印一段 traceback。最后一行才是关键：它告诉你是哪种错误、为什么。" },
      { t: "code", code: `print(int("abc"))

# ValueError: invalid literal for int() with base 10: 'abc'` },
      { t: "p", text: "常见的几种异常：" },
      { t: "list", items: [
        "<code>ValueError</code> — 值不对，比如把 \"abc\" 转成整数",
        "<code>ZeroDivisionError</code> — 除以 0",
        "<code>KeyError</code> — 字典里没有这个键",
        "<code>IndexError</code> — 列表下标越界",
        "<code>TypeError</code> — 类型用错了，比如数字加字符串",
        "<code>NameError</code> — 用了没定义过的名字"
      ]},
      { t: "h2", text: "try / except" },
      { t: "p", text: "把可能出错的代码放在 <code>try</code> 里，出错时不会崩溃，而是跳到 <code>except</code> 里执行。" },
      { t: "code", code: `def safe_divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "不能除以 0"

print(safe_divide(10, 2))
print(safe_divide(10, 0))` },
      { t: "p", text: "可以分别处理不同的异常，也可以用 <code>else</code> 表示「没出错时做什么」，用 <code>finally</code> 表示「无论如何都要做什么」（比如关闭文件）：" },
      { t: "code", code: `try:
    n = int("42")
except ValueError:
    print("输入的不是数字")
else:
    print("转换成功，n =", n)
finally:
    print("这一段总会执行")` },
      { t: "note", variant: "warn", tag: "不要这么写", text: "空着的 <code>except:</code> 会把所有错误都吞掉，包括你自己代码里的 bug，调试时非常痛苦。至少写清楚要接哪种异常。" },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "把字符串列表逐个转成整数，看看异常是怎么被接住的：" },
      { t: "run", code: `values = ["12", "7", "abc", "30", ""]

total = 0
for v in values:
    try:
        total += int(v)
    except ValueError:
        print(f"跳过无法转换的值：{v!r}")

print("合计：", total)` }
    ],
    quiz: [
      {
        q: "想用 math 模块里的 sqrt，正确的写法是？",
        options: ["include math", "import math 然后 math.sqrt()", "using math", "math.import()"],
        answer: 1,
        explain: "Python 用 import 导入模块，然后通过模块名调用里面的函数。"
      },
      {
        q: "int(\"abc\") 会抛出哪种异常？",
        options: ["TypeError", "ValueError", "KeyError", "SyntaxError"],
        answer: 1,
        explain: "类型没错（是字符串），但字符串的内容无法转换成整数，属于值错误 ValueError。"
      },
      {
        q: "try 块里的代码出错后，程序会怎样？",
        options: ["整个程序立即退出", "跳到对应的 except 继续执行", "自动重试三次", "忽略错误继续往下"],
        answer: 1,
        explain: "异常被对应的 except 接住，程序从 except 里继续往下走，不会崩溃。"
      }
    ]
  },

  {
    id: "classes",
    no: 9,
    title: "面向对象",
    minutes: 18,
    summary: "用 class 把数据和操作数据的函数放在一起。",
    lead: "最后一课。前面所有东西都是散的：变量、函数、字典。类把它们收拢成一个整体。",
    sections: [
      { t: "p", text: "类是一种自定义的类型。用 <code>class</code> 定义，用「类名加括号」创建实例（对象）。" },
      { t: "code", code: `class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return f"{self.name}：汪！"


d = Dog("豆豆")
print(d.name)
print(d.bark())` },
      { t: "p", text: "这里有三个新面孔：" },
      { t: "list", items: [
        "<code>class Dog:</code> — 定义一个类",
        "<code>__init__</code> — 创建对象时自动执行的初始化方法，用来设置属性",
        "<code>self</code> — 指向当前这个对象本身。方法第一个参数永远写它"
      ]},
      { t: "note", variant: "tip", tag: "怎么理解 self", text: "把 <code>self</code> 理解成「这个对象」。<code>self.name</code> 就是「这个对象的名字」。定义时要写，调用时不用传——<code>d.bark()</code> 会自动把 d 作为 self。" },
      { t: "h2", text: "属性与方法" },
      { t: "p", text: "属性是对象里存的数据，方法是对象能做的操作。方法里可以直接读写自己的属性：" },
      { t: "code", code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            return "余额不足"
        self.balance -= amount
        return self.balance


acc = BankAccount("小雨", 100)
print(acc.deposit(50))     # 150
print(acc.withdraw(500))   # 余额不足
print(acc.balance)         # 150` },
      { t: "h2", text: "__str__：让对象打印得好看一点" },
      { t: "p", text: "直接 print 一个对象，会得到一串看不懂的地址。定义 <code>__str__</code> 可以决定它被打印时的样子：" },
      { t: "code", code: `class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"


p = Point(3, 4)
print(p)                 # (3, 4)
print(f"坐标是 {p}")     # 坐标是 (3, 4)` },
      { t: "h2", text: "继承：一句话版本" },
      { t: "p", text: "让一个类拥有另一个类的全部属性和方法，再补充自己的东西。括号里写父类名即可：" },
      { t: "code", code: `class SavingsAccount(BankAccount):
    def add_interest(self, rate):
        self.balance *= 1 + rate
        return self.balance


s = SavingsAccount("阿杰", 1000)
s.deposit(500)
print(s.add_interest(0.03))   # 1545.0` },
      { t: "p", text: "SavingsAccount 自己没有写 deposit，但它从 BankAccount 那里继承了。这就是继承的意义：同样的逻辑只写一次。" },
      { t: "h2", text: "什么时候该用类" },
      { t: "p", text: "如果你发现自己在几个函数之间反复传同一组变量（比如到处传 <code>user_name</code>、<code>user_age</code>），那就是该把它们收进一个类的信号。数据和行为放在一起，代码会更短也更好改。" },
      { t: "note", variant: "tip", tag: "别过度设计", text: "不是所有东西都要写成类。一个只做一次转换的函数，写成函数就好。类是给「有状态、会被反复使用」的东西准备的。" },
      { t: "h2", text: "动手试试" },
      { t: "p", text: "补完 <code>Todo</code> 类，让 <code>done()</code> 把任务标记为完成，并让 <code>__str__</code> 打印成「[x] 内容」的样子：" },
      { t: "run", code: `class Todo:
    def __init__(self, title):
        self.title = title
        self.finished = False

    def done(self):
        self.finished = True

    def __str__(self):
        mark = "x" if self.finished else " "
        return f"[{mark}] {self.title}"


tasks = [Todo("写周报"), Todo("买牛奶")]
tasks[0].done()

for t in tasks:
    print(t)` }
    ],
    quiz: [
      {
        q: "__init__ 方法什么时候执行？",
        options: ["每次调用对象的方法时", "创建对象时自动执行", "程序结束时", "手动调用才执行"],
        answer: 1,
        explain: "__init__ 在创建实例的那一刻自动运行，用来初始化属性，不需要手动调用。"
      },
      {
        q: "方法定义里的 self 参数代表什么？",
        options: ["类名", "当前这个对象", "父类", "一个固定的全局变量"],
        answer: 1,
        explain: "self 指向调用该方法的那个对象。d.bark() 会自动把 d 传给 self。"
      },
      {
        q: "直接 print 一个对象，想看到自定义的格式，应该定义哪个方法？",
        options: ["__init__", "__str__", "__main__", "__print__"],
        answer: 1,
        explain: "__str__ 决定对象被 str() 或 print() 时显示的字符串。"
      }
    ]
  }
];
