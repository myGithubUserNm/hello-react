# React笔记

https://www.bootcdn.cn/react/ -- 前端常用库

前端课程代码库 -- https://github.com/TaoLoading/01-WebStudy/blob/master/18-React/02-React%E8%BF%9B%E9%98%B6/02-github%E6%90%9C%E7%B4%A2/components/item/item.css

## -1. 前端知识点

### -1.1 Javascript语言的两个运行环境

#### -1.1.1 浏览器

- 运行在浏览器上容易理解,我们写一个hello.html,拖拽到浏览器上后就被打开了

#### -1.1.2 Node服务器

- Node服务器并不"跑"你静态文件中的代码,而是启动一个http服务,他是个搬运工,浏览器请求Node,Node就会把html/js/css/图片等这些静态文件从硬盘上找到然后发送给浏览器

### -1.2 Javascript语言的对象

- Javascript与Java相似,数据分基本数据类型和引用类型,基本数据类型复制的是值,引用类型是地址

#### -1.2.1 ES通用内置对象(浏览器和Node共用)

- 基本数据类型如:string/number/boolean/null/undefined/symbol/bigint

- 引用类型有官方定义的也有自定义的,与Java相似

  - 官方定义的如:

    - Object / Array / String / Number / Boolean 
    - Date / Math / RegExp / JSON Promise / Map / Set / WeakMap / WeakSet Symbol / BigInt / Proxy / Reflect 
    - Error 系列（Error、SyntaxError、ReferenceError...）

  - 自定义的如:

    - ```javascript
      // 自定义一个人物对象
      const person = {
        // 属性：描述数据
        name: "小明",
        age: 18,
        gender: "男",
        // 方法：描述行为（值是函数）
        sayHello: function() {
          console.log("你好，我是" + this.name);
        }
      };
      ```

#### -1.2.2 浏览器内置对象

- 浏览器为 JS 扩展的能力，用来**操作页面、浏览器窗口、网络交互**，Node 里完全没有 `window/document` 这些。

##### -1.2.2.1 全局顶级对象

- `window`：浏览器全局根对象，所有 BOM/DOM/ 全局变量都挂载在它上面

##### -1.2.2.2 BOM 浏览器对象模型（操作浏览器窗口）

- `location`：URL 地址、跳转页面
- `navigator`：浏览器信息、设备信息
- `history`：前进 / 后退网页
- `screen`：屏幕尺寸
- `localStorage / sessionStorage`：本地存储
- `console`（浏览器有额外扩展）

##### -1.2.2.3 DOM 文档对象模型（操作页面 HTML 结构）

- `document`：整个网页文档根节点
- `Element / Node`：页面元素节点
- `Event`：网页事件对象（点击、输入等）

##### -1.2.2.4 常用 WebAPI 内置对象

- `XMLHttpRequest / Fetch`：网络请求
- `FormData`：表单数据
- `Blob / File`：文件二进制
- `WebSocket`：长连接通信

##### -1.2.2.5 示例

```js
window.alert('hello');
document.querySelector('div'); // Node 报错！不存在 document
location.href = 'https://xxx.com';
```

#### -1.2.2 Node内置对象

- Node 为服务端 JS 扩展能力，用来**操作服务器、文件、进程、网络、数据库底层**，没有 DOM/BOM。

##### -1.2.2.1 Node 全局顶级对象

- `global`：旧版 Node 全局对象
- `globalThis`：统一标准全局对象（浏览器 / Node 通用指向各自全局）
- `process`：🔥 Node 核心，进程信息、环境变量、命令行参数
- `__dirname / __filename`：当前文件目录 / 文件绝对路径（模块内全局可用）

##### -1.2.2.2 Node 核心内置模块（需 `require`/import 引入，原生自带无需安装）

高频常用：

- `fs`：文件读写操作
- `http / https`：搭建 Web 服务、发网络请求
- `path`：处理文件路径
- `url`：解析 URL
- `os`：操作系统信息
- `buffer`：二进制数据处理
- `stream`：流读写（大文件）
- `events`：事件触发器
- `crypto`：加密解密

##### -1.2.2.3 示例

```javascript
// Node 专属，浏览器无法运行
const fs = require('fs');
const http = require('http');
console.log(process.env); // 环境变量
```

### -1.3 this

#### -1.3.1 浏览器环境

- 浏览器的顶级宿主对象是 `window`（全局对象），所有全局变量、全局函数默认都挂载在 `window` 上。

##### -1.3.1.1 全局作用域直接打印this

- **规则**：全局作用域中，`this` 指向 `window` 对象。

- ```javascript
  // 直接在浏览器控制台/script标签顶层书写
  console.log(this); 
  // 输出：Window {window: Window, self: Window, document: document, ...}
  ```

##### -1.3.1.2 普通函数内打印this

- **规则**：
  - 非严格模式：`this` 指向 `window`
  - 严格模式（`'use strict'`）：`this` 为 `undefined`

- ```javascript
  // 非严格模式
  function normalFn() {
    console.log(this);
  }
  normalFn(); // 输出：Window 对象
  
  // 严格模式
  'use strict';
  function strictFn() {
    console.log(this);
  }
  strictFn(); // 输出：undefined
  ```



##### -1.3.1.3 对象方法内打印this

- **规则**：`this` 指向**调用该方法的对象**（谁调用指向谁）。

```javascript
const person = {
  name: "浏览器测试",
  say: function () {
    console.log(this);
  }
};

person.say(); 
// 输出：{ name: '浏览器测试', say: [Function: say] }（指向 person 对象）
```

##### -1.3.1.4 ☆箭头函数内打印this

- **规则**：箭头函数**没有自己的 this**，继承**外层作用域的 this**。

- ```javascript
  // 全局箭头函数：继承全局 this → window
  const arrowFn = () => {
    console.log(this);
  };
  arrowFn(); // 输出：Window 对象
  
  // 对象内箭头函数：继承全局 this（而非对象）
  const obj = {
    fn: () => {
      console.log(this);
    }
  };
  obj.fn(); // 输出：Window 对象
  ```

#### -1.3.2 Node环境

### -1.4 类的知识

#### -1.4.1 类的定义

```javascript
<script type="text/javascript">
        class Person {
            // 构造器方法
            constructor(name, age) {
                this.name = name;
                this.age = age;
            }
            // 一般方法
            speak() {
                console.log(this);
                console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
            }
        }
        let p = new Person("Tom", 18);
        p.speak();
    </script>
```

#### -1.4.2 类的继承

```javascript
 <script type="text/javascript">
        class Person {
            // 构造器方法
            constructor(name, age) {
                this.name = name;
                this.age = age;
            }
            // 一般方法
            speak() {
                console.log(this);
                console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
            }
        }
        const p = new Person("Tom", 18);
        p.speak();

        class Student extends Person {
            constructor(name,age,grade){
                super(name,age);
                this.grade = grade;
            }
            speak() {
                console.log(`Hello, my name is ${this.name} and I am ${this.age} years old, and I am in ${this.grade}年级.`);
            }
            study() {
                console.log(`I am studying ${this.grade}年级.`);
            }
        }
        const s = new Student("jerry", 19, '高一');
        s.speak();
        s.study();
    </script>
```

### -1.5 TypeScript

#### -1.5.0 TS介绍

- 所有合法的 JavaScript 代码，都是合法的 TypeScript 代码，但 TS 在 JS 基础上增加了类型系统、更先进的语法，最终会编译成普通 JS 运行在浏览器 / Node.js 中
- 可以用一个超形象的比喻：
  - JavaScript 是「毛坯房」，能住，但没规划、容易乱、容易出问题；
  - TypeScript 是「精装修房」，在毛坯房基础上做了户型规划（类型），更安全、更好用、更规范，本质还是房子（运行时还是 JS）

#### -1.5.1 为什么需要TS

- JS是动态类型,写起来快,但是大型项目里有致命问题：
  - 变量类型随意改，容易出bug；
  - 别人写的代码，不知道参数/返回值是什么类型；
  - 团队协作混乱，代码难以维护;
  - TS 就是为了解决这些问题诞生的：给 JS 加类型，让代码更安全、更清晰、更适合团队开发;

### -1.6 Javascript的一些语法

#### -1.6.1 Javascript原生绑定事件的三种方式

```javascript
<body>
    <button id="btn1">点我1</button>
    <button id="btn2">点我2</button>
    <button id="btn3" onclick="clickBtn3()">点我3</button>

    <script type="text/javascript">
        const btn1 = document.getElementById("btn1");
        btn1.addEventListener("click", () => {
            alert("btn1 clicked");
        });
        const btn2 = document.getElementById("btn2");
        btn2.onclick = () => {
            alert("btn2 clicked");
        }
        function clickBtn3() {
            alert("btn3 clicked");
        }
    </script>
</body>
```

#### -1.6.2 展开运算符

- 展开运算符的用法

  - 展开一个数组.注意!展开运算符不能展开对象
  - 在方法入参中使用

- 形似展开运算符的用法

  - 复制对象,用`{...person}`.注意!{...某对象}是ES的一个语法规则,这里不是展开运算符

- ```javascript
      <script type="text/javascript">
          let arr1 = [1, 3, 5,7,9];
          let arr2 = [2, 4, 6, 8,10];
  //1.展开运算符只能展开数组,不能展开对象
          let arr = [...arr1, ...arr2];
          console.log(arr);//输出结果[1, 3, 5, 7, 9, 2, 4, 6, 8, 10]
          console.log(...arr);//输出结果1 3 5 7 9 2 4 6 8 10
  //2.展开运算符可以展开函数参数
          function fu(...num) {
              num.reduce((pre, cur) => {
                  console.log('pre' + pre + ' cur' + cur + ' pre + cur' + (pre + cur));
                  return pre + cur;
              });
          }
          fu(...arr);
  //3.展开运算符放在花括号内作为复制对象的ES语法
          let person = {
              name : '张三',
              age : 18
          };
          // console.log(...person);  注意!展开运算符不能展开对象
          let personCopy = {...person};
          personCopy.name = '李四';
          console.log(personCopy);
      </script>
  ```

- React中可以在标签属性中.注意!原生的Javascript是不能用展开运算符展开对象的,在jsx中只有标签体内属性中可以用`{...}`

#### -1.6.3 默认暴露与分别暴露

- 暴露于导入
  - 把某一个文件中的某一个对象(属性/方法/对象等等等都可以)暴露export了,在另一个文件中才能导入Import了
- 默认暴露
  - 一个文件可以有一个默认暴露的对象,一般在文件结尾写`export default App`,这时候导入时可以改名字不叫App`Import APPComponent from '../App'`,因为只有一个默认暴露的对象,就可以改名字,但一般都叫原名
- 分别暴露
  - 一个文件中的对象有很多,某一个对象被当做默认暴露了,其他对象该怎么暴露呢?在定义时直接加export : `export class App{}`
- 导入
  - 若是混合暴露,可以有一种写法为`import React,{Component}`,这里的花括号不是代表解构赋值,而是取分别暴露的对象

# 0. 初始React的零碎知识点

- 前端页面的三驾马车:html--壳子/结构  css--衣服/样式  JavaScript--交互
  - JS的拆分封装被称为模块化
  - 整体的拆分被称为组件化
- React特点
  - 采用组件化模式、声明式编码，提高开发效率及组件复用率
  - 在ReactNative中可以使用React语法进行移动端开发
  - 使用虚拟DOM+优秀的Diffing算法，尽量减少与真实DOM的交互
    - 虚拟DOM:
      - 本质是object类型的对象（一般对象）
      - 虚拟DOM比较“轻”，真实DOM比较“重”，因为虚拟DOM是React内部在用，无需真实DOM上那么多的属性
      - 虚拟DOM最终会被React转化为真实DOM，呈现在页面上



## 1. hello_react

## 1.1 依赖准备

- 文件都在../packet目录下

### 1.1.1 babel

- babel功能:

  - babel是一个JavaScript的编译器

  - 可以解决语法层面的兼容性问题,将ES6及之后的新语法转ES5

  - 可以处理React的JSX语法,将我们写的JSX转为浏览器能识别的原生JS代码

    - 转换前

      ![babel介绍_babel转换前代码介绍](../note/png/babel介绍_babel转换前代码介绍.png)

    - 转换后

      ![babel介绍_babel转换后代码效果](../note/png/babel介绍_babel转换后代码效果.png)

  - 可以给旧环境补全ES6+的新API

### 1.1.2 react-dom

- react的扩展库,帮我们操作DOM

### 1.1.3 react.deveopment

- react的核心库

### 1.1.4 props-types

- 组件三大属性之一props要用的包,早期这个包中的代码是在核心库里的,但这个包开发时可能用不上,从React16之后就给拆出来单独封装了

# 2. JSX语法

## 2.0 JSX语法简介

- JSX全称为javascript xml，是一种类似于XML的JS扩展语法

- 其作用主要是简化创建虚拟DOM

## 2.1 JSX语法规则

- 定义虚拟DOM时，不要写引号

- 标签中混入JS表达式时要用{}

  - > [!NOTE]
    >
    > - 一定注意区分：**js语句**（代码）与 **js表达式**
    >
    > - 表达式：一个表达式会产生一个值，可以放在任何一个需要值的地方(左侧写一个 const a = 能够接的东西是表达式)
    >   - 下面这些都是表达式：
    >     - a
    >     - a+b
    >     - demo(1)
    >     - arr.map()
    >     - function test （）{}
    >   - 下面这些都是语句（代码）：
    >     - if(){}
    >     - for()
    >     - switch(){case:xxxx}

- 样式的类名指定不要用class，要用className

  - 在html中引入样式是标签中class = "title"
  - 在ES6中class是定义类的关键字，为了避开这个关键字，JSX就用了className这个关键字

- 内联样式，要用style={{key:value}}的形式去写

  - 第一个花括号代表接下来要写js表达式了，如果不加第二个花括号他就要去找引用对象了

- 只有一个根标签

- 标签必须闭合

- 标签首字母

  - 若小写字母开头，则将改标签转为html中同名元素，若html中无该标签对应的同名元素，则报错
  - 若大写字母开头，react就去渲染对应的组件，若组件没有定义，则报错

- ![jsx语法代码示例](../note/png/jsx语法代码示例.png)

## 2.2 JSX动态展示列表

![jsx动态展示列表_js与标签混着](../note/png/jsx动态展示列表_js与标签混着.png)

# 3.组件

## 3.0 浏览器插件功能

- React Develop Tools
  - Components
    - ![浏览器插件react_develop_tools效果](../note/png/浏览器插件react_develop_tools效果.png)

## 3.1 函数式组件

```jsx
<script type="text/babel">
        // 1.创建函数式组件 组件包含全部元素,包括结构html,衣服css,行为js,音视频等等等等
        function Demo() {
            return <h2>我使用函数式定义的组件,适用于[简单组件的定义]</h2>;
        }
        // 2.渲染组件到页面
        ReactDOM.render(<Demo/>, document.getElementById("test"));
 </script>
```

-  ReactDOM.render后React干了什么?
  - React解析组件标签，找到了Demo组件
  - 发现组件是使用函数定义的，随后调用该函数，将返回的虚拟DOM转为真实DOM，随后呈现在页面中。

## 3.2 类式组件

```jsx
<script type="text/babel">
        // 1.创建类式组件 组件包含全部元素,包括结构html,衣服css,行为js,音视频等等等等
        class Demo extends React.Component {//重点1:继承React.Component
            render() {//重点2:重写render方法
                return <h2>我使用类式定义的组件,适用于[复杂组件的定义]</h2>;//重点3:返回组件内容
            }
        }
        // 2.渲染组件到页面
        ReactDOM.render(<Demo/>, document.getElementById("test"));
</script>
```

- 语法
  - 构造器construct
    - 类被加载时执行一次
  - 继承React.Component
  - 重写rand方法
    - 执行n+1次:初始化一次,每被渲染(前端页面发生变化)一次则执行一次

- 返回组件内容

- ReactDOM.render后React干了什么?

- React解析组件标签，找到了Demo组件
- 发现组件是使用类定义的，随后new出类的实例，并通过实例来调用rander方法
- 将rander方法返回的虚拟DOM转为真实DOM，随后呈现在页面中

- **关于Demo的叫法**
  - Demo是一个类,类有实例对象,但是因为Demo继承了React.Component,所以一些文章称为**[组件实例对象]**

## 3.3 组件实例的三大重要属性

### 3.3.0 看见state/context/props/refs

```
<script type="text/babel">
        // 1.创建类式组件 组件包含全部元素,包括结构html,衣服css,行为js,音视频等等等等
        class Demo extends React.Component {//重点1:继承React.Component
            render() {//重点2:重写render方法
              	console.log("这里的this对象:", this);
                return <h2>我使用类式定义的组件,适用于[复杂组件的定义]</h2>;//重点3:返回组件内容
            }
        }
        // 2.渲染组件到页面
        ReactDOM.render(<Demo/>, document.getElementById("test"));
</script>
```

- 打印结果:
  - ![react三大属性在控制台打印效果](../note/png/react三大属性在控制台打印效果.png)
- 当我们定义一个类式组件时,React已经给我们准备好了state,context,props,refs了,等着我们去填充

### 3.3.1 三个属性的主要作用概括

- state : 组件内部要用的数据,与外部无关(事件也是组件内的事情)
  - 场景:比如你要记录某个按钮被点击的次数,就可以把这个次数记录到state中
- props : 外部传入组件的对象(方法属性都可以),可读/用但不可改
  - 场景 : 一个form,一个table中的数据很可能是从后端拿到的,也就是我们先拿到数据,后传入组件,组件中的form或table再展示这个数据.这时候就用到了props
- ref : 组件内部标签体的属性被封装为ref
  - 场景 : 当我们定义一个input输入框,用户输入到框内的数据怎么拿到呢?通过ref来拿

### 3.3.1 state

#### 3.3.1.1 state的理解

- 后端角度:state即状态.后端微服务一般是无状态的,数据库一般被称为是有状态的.设想一个微服务A保存了某个类的某个实例属性,集群部署情况下,微服务A挂掉了,那微服务B是拿不到A中保存的属性值的,所以微服务一般是无状态的.从这个角度来理解,state即数据.
- React角度:React中我们const demo = xxx可以理解为定义了一个数据,把这个数据交给React,React会先将其转为虚拟DOM,然后React再将虚拟DOM转化为浏览器能展示的真实DOM.从这个角度来理解,state就是我们要交给React的数据.
  - ![react原理](../note/png/react原理.png)

#### 3.3.1.2 state的使用

- state的语法
  - 在类中直接定义`state = { }`
  - 在构造函数和render方法中拿state直接用`this.state`,在普通方法中也是用`this.state`,但普通方法的语法要用`functionA = () => {}`的形式

- state的使用案例

```jsx
<script type="text/babel">
        class ArtOfWar extends React.Component {
            constructor(props) {
                super(props);
              //在构造方法中初始化state
                this.state = {
                    text : ["骄", "败", "哀", "胜"],
                    textIndex : 0
                };
                
                this.artOfWarShowRule = this.artOfWarShowRule.bind(this);
            }

            render() {
                const {text, textIndex} = this.state;
                let before = text[textIndex % text.length];
                let after = text[(textIndex + 1) % text.length];
                let showText = `${before}兵必${after}`
                // 标签内的事件绑定的花括号内语法与原生js不同,原生js有小括号,jsx中没有.
                // 因为在jsx中你加了小括号就代表去拿这个方法的返回值,即你不触发事件也会调用一次函数
                return (
                    <h1 onClick={this.artOfWarShowRule}>{showText}</h1>
                )
            }

            artOfWarShowRule() {
                let {textIndex} = this.state;
                this.setState({
                    textIndex : textIndex + 1
                });
                console.log(this.state.textIndex);
            }
        }
        ReactDOM.render(<ArtOfWar/>, document.getElementById("test"));
</script>
```

- 案例中两个关注点

  - 如何给state赋值

    - state是Recat的关键字,不能像普通变量那样通过`this.state = {}`这样来赋值,需要调用setState函数来赋值,如示例中的代码
    - setState方法中只传入了state的某个属性,则只改变state的这个属性,而不是将state中的其他属性置为空

  - 如何拿到state

    - 就是this.state
    - 在构造方法中this指类的实例对象,this.state没问题
    - 在rand方法中,是React帮我们创建了实例对象后,再调用实例对象的rand方法,this.state也没问题
    - 在普通方法中,如artOfWarShowRule(),其方法内的this指向调用该方法的实例对象,但是artOfWarShowRule方法是在标签内的onClick调用的,不是像rand方法一样是React创建的实例对象调用的,此时在严格模式下this是undifend.所以,该如何拿到state呢?两种方案:使用bind或使用"-1.3.1.4"中介绍的语法规则,前者如案例中,后者演示在简写state的章节

  - bind介绍

    - ```jsx
      <script type="text/javascript">
              function demo(){
                  console.log(this);
              }
              // demo直接调用就是没有实例对象去调用demo,那给demo绑定实例对象
              // 那绑定实例对象后的结果还是demo吗?不是,是一个新的函数,所以要用const fu去接一下,然后调用fu,这个时候直接调用就是调用了一个绑定了实例对象的demo
              const fu = demo.bind({a:1});
              demo = fu;
              demo();
      </script>
      ```

      

- state的简写(语法优化)

```jsx
<script type="text/babel">
        class ArtOfWar extends React.Component {
            // state作为类的属性,直接初始化,不再在构造器中初始化
            state = {
                text : ["骄", "败", "哀", "胜"],
                textIndex : 0
            }
            render() {
                const {text, textIndex} = this.state;
                let before = text[textIndex % text.length];
                let after = text[(textIndex + 1) % text.length];
                let showText = `${before}兵必${after}`
                return (
                    <h1 onClick={this.artOfWarShowRule}>{showText}</h1>
                )
            }
            // 箭头函数没有自己的 this,所以在函数内的this继承外层作用域的 this
            artOfWarShowRule = () => {
                let {textIndex} = this.state;
                this.setState({
                    textIndex : textIndex + 1
                });
                console.log(this.state.textIndex);
            }
        }
        ReactDOM.render(<ArtOfWar/>, document.getElementById("rootDiv"));
    </script>
```

### 3.3.2 props

- props的语法(简写的):
  - 先定义一个对象,对象中可以包含属性/方法
  - 在创建虚拟DOM时将对象使用展开运算符的语法(即`{...对象名}`)传入组件中
  - 在组件中直接`this.props.属性名/方法名`就可以接到数据/方法
  - 也可以使用`static propTypes = {}`来规定传入参数的数据类型,使用`static defaultProps = {}`来设定数据的默认值

- props的使用

```jsx
 <script type="text/babel">
        // 第一版实现
        // class Person extends React.Component {
        //     render() {
        //         return (
        //             <ul>
        //                 <li>姓名:张三</li>
        //                 <li>性别:男</li>
        //                 <li>年龄:18</li>
        //             </ul>
        //         );
        //     }
        // }
        // ReactDOM.render(<Person/>, document.getElementById("rootDiv"));

        // 第二版实现
        // class Person extends React.Component {
        //     render() {
        //         return (
        //             <ul>
        //                 <li>姓名:{this.props.name}</li>
        //                 <li>性别:{this.props.sex}</li>
        //                 <li>年龄:{this.props.age}</li>
        //             </ul>
        //         );
        //     }
        // }
        // ReactDOM.render(<Person name="张三" sex="男" age="18"/>, document.getElementById("rootDiv"));

        // 第三版实现
        class Person extends React.Component {
            render() {
                return (
                    <ul>
                        <li>姓名:{this.props.name}</li>
                        <li>性别:{this.props.sex}</li>
                        <li>年龄:{this.props.age}</li>
                    </ul>
                );
            }
        }
        const p = {name: "张三", sex: "男", age: "18"};
        ReactDOM.render(<Person {...p}/>, document.getElementById("rootDiv"));
</script>
<body>
    <div id="rootDiv1"></div>
    <div id="rootDiv2"></div>
    <div id="rootDiv3"></div>
    <div id="rootDiv4"></div>
    <div id="rootDiv5"></div>

    <script src="../js/react.development.js"></script>
    <script src="../js/react-dom.development.js"></script>
    <script src="../js/babel.min.js"></script>
    <script src="../js/prop-types.js"></script>

    <script type="text/babel">
        class Person extends React.Component {
            render() {
                return (
                    <ul>
                        <li>姓名:{this.props.name}</li>
                        <li>性别:{this.props.sex}</li>
                        <li>年龄:{this.props.age + 1}</li>
                    </ul>
                );
            }
        }
        Person.propTypes = {
            name: PropTypes.string.isRequired,
            sex: PropTypes.string,
            age: PropTypes.number,
            speak: PropTypes.func
        }
        Person.defaultProps = {
            sex: "不男不女",
            age: 18
        }
        // 正常情况
        const p1 = {name: "张三", sex: "男", age: 30};
        ReactDOM.render(<Person {...p1}/>, document.getElementById("rootDiv1"));
        const p2 = {name: "李四", age: 30};
        ReactDOM.render(<Person {...p2}/>, document.getElementById("rootDiv2"));
        ReactDOM.render(<Person name="王五"/>, document.getElementById("rootDiv3"));

        function speak() {
            alert("speak");
        }
        const p4 = {name : "赵六",speak};
        ReactDOM.render(<Person {...p4}/>, document.getElementById("rootDiv4"));
        
        ReactDOM.render(<Person name="佩七" speak={speak}/>, document.getElementById("rootDiv5"));
    </script>
</body>
<body>
    <div id="rootDiv1"></div>
    <div id="rootDiv2"></div>
    <div id="rootDiv3"></div>
    <div id="rootDiv4"></div>

    <script src="../js/react.development.js"></script>
    <script src="../js/react-dom.development.js"></script>
    <script src="../js/babel.min.js"></script>
    <script src="../js/prop-types.js"></script>

    <script type="text/babel">
        class Person extends React.Component {
            state = {
                text: "Hello World"
            }
            static propTypes = {
                name: PropTypes.string.isRequired,
                sex: PropTypes.string,
                age: PropTypes.number,
                speak: PropTypes.func
            }
            static defaultProps = {
                sex: "不男不女",
                age: 18,
                speak: () => {
                    console.log("默认speak----" + this.state.text);
                }
            }
            render() {
                return (
                    <ul>
                        <li>姓名:{this.props.name}</li>
                        <li>性别:{this.props.sex}</li>
                        <li>年龄:{this.props.age}</li>
                        <button onClick={this.props.speak}>speak</button>
                    </ul>
                );
            }
        }
        const p1 = {name: "张三", sex: "男", age: 30};
        ReactDOM.render(<Person {...p1}/>, document.getElementById("rootDiv1"));
        const p2 = {name: "李四", age: 30};
        ReactDOM.render(<Person {...p2}/>, document.getElementById("rootDiv2"));
        ReactDOM.render(<Person name="王五"/>, document.getElementById("rootDiv3"));
        const speak = () => {
            console.log("传入speak--" + this.state.text);
        }
        const p3 = {name : "赵六",speak};
        ReactDOM.render(<Person {...p3}/>, document.getElementById("rootDiv4"));
    </script>
</body>
<body>
    <div id="rootDiv1"></div>
    <div id="rootDiv2"></div>
    <div id="rootDiv3"></div>
    <div id="rootDiv4"></div>

    <script src="../js/react.development.js"></script>
    <script src="../js/react-dom.development.js"></script>
    <script src="../js/babel.min.js"></script>
    <script src="../js/prop-types.js"></script>

    <script type="text/babel">
        // 组件外部定义的方法（逻辑在组件外），通过 this 访问组件实例的 state/props
        const externalSpeak = function(obj,myProps) {
            alert(`${obj.background},${myProps.name}${myProps.action}`);
        }

        class Person extends React.Component {
            state = {
                background: "十八路诸侯联席会上"
            }
            static propTypes = {
                name: PropTypes.string,
                action: PropTypes.func
            }
            static defaultProps = {
                name: "诸侯",
                // 默认的 speak 也使用箭头函数 + 参数方式，避免 this 指向问题
                action: (instance,myProps) => {
                    alert(`${instance.state.background},${myProps.name}说"是的,吃什么啊"`);
                }
            }
            // 内部封装：点击时将组件实例 this 传给外部传入的 speak 方法
            handleSpeak = () => {
                this.props.action(this,this.props);
            }
            render() {
                return (
                    <ul>
                        <li>姓名:{this.props.name}</li>
                        {/* 点击按钮 → 调用 handleSpeak → 执行外部传入的 speak(this) → 外部方法通过参数拿到组件实例 */}
                        <button onClick={this.handleSpeak}>故事</button>
                    </ul>
                );
            }
        }
        function action1(instance,myProps) {
            alert(`${instance.state.background},${myProps.name}温酒斩华雄`);
        }
        const p1 = {name: "关羽", action: action1};
        ReactDOM.render(<Person {...p1}/>, document.getElementById("rootDiv1"));
        function action2(instance,myProps) {
            alert(`${instance.state.background},${myProps.name}说:"你走了我们吃什么?"`);
        }
        const p2 = {name: "曹操", action: action2};
        ReactDOM.render(<Person {...p2}/>, document.getElementById("rootDiv2"));
        ReactDOM.render(<Person/>, document.getElementById("rootDiv3"));
    </script>
</body>
```

- props注意的点
  - props的数据只读不改
  - 一般我们写类时不写构造方法,若写了构造方法则构造方法入参应为props,super时也应把props传入
  - 函数式组件没有state和refs的属性但有props的属性,但我们一般不用函数式组件,这里也就不记相关的笔记了

### 3.3.3 ref

- ref的语法
  - 字符串形式
    - 在标签中写`ref = "自定义节点名"`,要拿这个值的话直接`this.refs.自定义节点名.value`,因为`this.refs.自定义节点名`拿到的是整个标签,我们一般需要的是标签的value
  - 回调函数形式
    - 在标签中写`ref = {(currentNode) = > {this.自定义节点名 = currentNode}}`,这个写法的意思是当前节点为currentNode(参数名),把当前节点赋值给this的一个属性.简写为`ref = {c => this.自定义节点名 = c}`,想要拿标签直接就`this.标签名`,拿标签中的值为`thsi.自定义节点名.value`
  - 创建容器形式
    - 在类中写`自定义节点名 = React.createRef()`,在标签中写`ref = {this.自定义节点名}`,使用时为`const {value} = this.自定义节点名.current`
  - 回调函数形式采用内联函数时的调用次数问题
    - 标签被重新渲染时,React会先丢弃掉我们定义的函数实体,然后再创建,这样该函数会被执行两次,第一次如果通过回调函数拿到节点就拿到null了,第二次能正确拿到
    - 该问题对实际使用没有任何影响,开发时一般就用回调函数的内联函数形式
- ref的使用

```jsx
<script type="text/babel">
        // 字符串类型效率不高,是过时的api
        class StarChasing extends React.Component {
            attack = () => {
                const name = this.refs.name.value;
                alert(`${name}不喜欢你`);
            }
            doNot = () => {
                const doNot = this.refs.doNot.value;
                alert(`别${doNot}了,这才哪儿到哪儿,以后有你扎心的`);
            }
            render() {
                return (
                   <biz>我喜欢
                    <input type="text" ref="name" placeholder="请输入姓名"/>
                    <button onClick={this.attack}>点击</button>
                    <input type="text" ref="doNot" onBlur={this.doNot} placeholder="请输入心情"/>
                   </biz>
                );
            }
        }
        ReactDOM.render(<StarChasing/>, document.getElementById("rootDiv"));
</script>
<script type="text/babel">
        class StarChasing extends React.Component {
            attack = () => {
                const {name} = this;
                alert(`${name.value}不喜欢你`);
            }

            doNot = () => {
                const {doNot} = this;
                alert(`别${doNot.value}了,这才哪儿到哪儿,以后有你扎心的`);
            }
            
            render() {
                return (
                   <div>我喜欢
                    <input type="text" ref={currentNode => this.name = currentNode} placeholder="请输入姓名"/>
                    <button onClick={this.attack}>点击</button>
                    <input type="text" ref={currentNode => this.doNot = currentNode} onBlur={this.doNot} placeholder="请输入心情"/>
                   </div>
                );
            }
        }
        ReactDOM.render(<StarChasing/>, document.getElementById("rootDiv"));
</script>
<script type="text/babel">
        class StarChasing extends React.Component {
            // 先定义一个state,通过改变state中的属性来控制DOM的变化,DOM变化就会重新进行渲染
            state = {
                bool: false
            }
            change = () => {
                const bool = this.state.bool
                this.setState({
                    bool: !bool
                });
            }

            sout = () => {
                const {input} = this;
                alert(`你输入的内容是:${input.value}`);
            }
            save = (currentNode) => {
                this.input = currentNode;
                console.log('@',currentNode);
            }

            render(){
                return (
                    <div>
                       <h1>{this.state.bool ? "再见" : "不见"}</h1><button onClick={this.change}>点击重新渲染DOM</button> <br/>
                       {/**<input type="text" ref={(c) => {this.input = c;console.log('@',c)}} /><button onClick={this.sout}>点击输入input中的内容</button>*/}
                       <input type="text" ref={this.save} /><button onClick={this.sout}>点击输入input中的内容</button>

                    </div>
                )
            }
            //页面初始化时,控制台会打印出@及input标签;当change方法使页面重新渲染时,控制台会打印两次,第一次为@及null,第二次为@及input标签
            //解释:初始化时React看到你在标签中写了个方法,React就帮你调用下方法,这时候这个方法是一个方法实例.
            //页面重新渲染时,React会先丢弃这个方法实例,这时候这个方法实例就变成了null,然后再重新创建这个方法实例,这时候就有值了
            //注意:这样对使用没有任何影响,只是说React有这个现象
            //如果不想要出现这样的问题,可以用类的绑定函数的形式来写


        }
        ReactDOM.render(<StarChasing />, document.getElementById("rootDiv"));
</script>
<script type="text/babel">
        class App extends React.Component {
            state = {
                count: 0
            }
            static propTypes = {
                
            }
            static defaultProps = {
                
            }
            ref1 = React.createRef();
            ref2 = React.createRef();
            ref3 = React.createRef();

            handleClick = () => {
                const text1 = this.ref1.current.value;
                alert(`${text1}天下第一`);
            }
            handleBlur = () => {
                const text3 = this.ref3.current.value;
                alert(`${text3}?反弹!`);
            }

            render() {
                return (<div>
                         <input ref={this.ref1} type="text" /><br/>
                         <input ref={this.ref2} type="text" /><br/>
                         <button onClick={this.handleClick}>确定?</button>
                         <input ref={this.ref3} type="text" onBlur={this.handleBlur} />
                        </div>);
            }
        }
        ReactDOM.render(<App />, document.getElementById('app'));
</script>
```

## 4.事件绑定

### 4.1 Javascript原生事件绑定

#### 4.1.1 Javascript原生事件介绍

##### 4.1.1.1 事件的组成

- **事件目标（Event Target）**
  触发事件的 DOM 元素，例如 `<button>`、`<div>` 等
- **事件类型（Event Type）**
  事件的名称，如 `"click"`、`"keydown"`、`"load"` 等
- **事件处理函数（Event Handler）**
  当事件发生时执行的函数

##### 4.1.1.2 常见事件

- 最常见没有之一

  - `onclick`点击事件
  - `onsubmit`表单提交事件

- 其次常见

  - `onblur`失去焦点事件
  - `onchange`值被改变

- 其他常见事件

  - 鼠标事件
  
    - `dblclick`：双击
    - `mousedown` / `mouseup`：鼠标按下/松开
    - `mousemove`：鼠标移动
    - `mouseover` / `mouseout`：鼠标移入/移出
    - `mouseenter` / `mouseleave`：不冒泡的移入/移出

  - 键盘事件

    - `keydown`：按键按下
    - `keyup`：按键松开
    - `keypress`：已废弃，不推荐使用

    > 可通过 `event.key` 或 `event.code` 获取按键信息。

  - 表单事件

    - `focus` / `blur`：获得/失去焦点
    - `change`：值改变（如 input、select）
    - `input`：输入时触发（实时）
    - `submit`：表单提交

  - 窗口事件

    - `load`：页面或资源加载完成
    - `resize`：窗口大小改变
    - `scroll`：滚动
    - `unload` / `beforeunload`：页面卸载前

  - 触摸事件（移动端）

    - `touchstart`、`touchmove`、`touchend`

##### 4.1.1.3 事件流介绍

- 在html中,DOM元素是"树结构"的,给一个目标DOM元素绑定事件并触发后,其上层DOM元素所绑定的事件也会被触发

  - ```javascript
    <body>
      <div id="parent" style="padding:20px; background:lightblue;" 
           onclick="console.log('父元素捕获到冒泡事件')">
        父元素
        <button onclick="console.log('子元素被点击了')">点击我</button>
      </div>
    </body>
    //控制台会输出:
    //子元素被点击了
    //父元素捕获到冒泡事件
    ```

- 一个事件触发有三个阶段:

  - 捕获阶段:从上往下传播
  - 目标阶段:事件到达目标元素
  - 冒泡阶段:从目标元素往上传播

- 我们可以通过不同的写法使某个事件方法在某个阶段才执行,比如让方法在冒泡阶段执行,那体现的效果就是我们能看到事件冒泡的效果而看不到事件捕获的效果

- 事件冒泡的写法:`onclick = "console.log('冒泡')"`或 `parent.addEventListener("click", () => console.log("parent 冒泡"), false)})`

  - 为什么onclick写在标签内是冒泡?因为早期的DOM(被称为DOM0级)只有冒泡阶段的概念,没有捕获阶段的概念,而onclick写在标签内就是一种DOM0级的写法,而addEventListener是DOM2级的写法

- 事件捕获的写法:`parent.addEventListener("click", () => console.log("parent 捕获"), true)})`

##### 4.1.1.4 特殊事件类型的事件流

| 事件类型              | 是否支持捕获 | 是否支持冒泡 | 备注                         |
| :-------------------- | :----------- | :----------- | :--------------------------- |
| 鼠标事件（click等）   | ✅            | ✅            | 完全支持事件流               |
| 键盘事件（keydown等） | ✅            | ✅            | 完全支持事件流               |
| focus/blur            | ❌            | ❌            | 使用 focusin/focusout 替代   |
| mouseenter/mouseleave | ❌            | ❌            | 使用 mouseover/mouseout 替代 |
| load/unload           | ❌            | ❌            | 仅在目标阶段触发             |

##### 4.1.1.5 事件流的应用场景

- 事件委托

  - 比如有一个一级标题下有若干个二级标题,点击每一个二级标题都要执行某个方法,那常规写法是为每一个二级标题绑定click事件,这样写就不优雅了,我们可以将事件绑定到一级标题上,这样无论点击那一个二级标题,冒泡到一级标题时方法都会被执行

  - ``````javascript
    document.getElementById('parent').addEventListener('click', function(e) {
      //e.target为获得触发事件方法的元素,在这里指e.target存在是非undifend的
      //e.target.matches('button.className'),
      if (e.target && e.target.matches('button.className')) {
        console.log('Button clicked:', e.target.textContent);
      }
    });
    ``````

- 阻止事件传播

- 全局事件监控

  - 在捕获阶段监听所有点击事件，用于日志记录、埋点分析等
  
- 阻止默认行为

  - 使用 `event.preventDefault()` 阻止浏览器默认行为(如链接跳转、表单提交)
  

#### 4.1.2 原生事件绑定常用的写法

```````javascript
//第三种onclick = "functionName()"是最常用的
<body>
    <button id="btn1">点我1</button>
    <button id="btn2">点我2</button>
    <button id="btn3" onclick="clickBtn3()">点我3</button>

    <script type="text/javascript">
        const btn1 = document.getElementById("btn1");
        btn1.addEventListener("click", () => {
            alert("btn1 clicked");
        });
        const btn2 = document.getElementById("btn2");
        btn2.onclick = () => {
            alert("btn2 clicked");
        }
        function clickBtn3() {
            alert("btn3 clicked");
        }
    </script>
</body>
```````

### 4.2 React中的事件绑定

#### 4.2.1 语法规则

- 通过onXxx属性指定事件处理函数（注意大小写）
  - React使用的是自定义（合成）事件，而不是使用的原生DOM事件
  - React中的事件是通过事件委托方式处理的（委托给组件最外层的元素）
- 通过event.target可以得到发生事件的DOM元素对象

#### 4.2.2 事件绑定替代ref

- 使用ref

  - ```
    <script type="text/babel">
            //非受控组件:就是使用ref的写法
            class Login extends React.Component {
             state = {
                username: '',
                password: ''
             }  
    
             handleSubmit = (event) => {
                event.preventDefault()//阻止表单的默认行为
                alert(`用户名：${this.username.value}，密码：${this.password.value}`)
             }
             
             render() {
                return (
                    <div>
                        <form  onSubmit={this.handleSubmit}>
                            用户名<input ref = {c => this.username = c} type="text" name="username" />
                            密码<input ref = {c => this.password = c} type="password" name="password" />
                            <button>登录</button>
                        </form>
                    </div>
                )
             }
            }
            ReactDOM.render(<Login />, document.getElementById('app'));
        </script>
    ```



- 不使用ref

  - 给元素绑定事件如`onChange = {this.handleChange}`,在事件中通过`event.getTarget`来获取到元素,再将元素的value存入state中,用时从state中取

  - ```jsx
    <script type="text/babel">
            //受控组件:不使用ref的写法
            class Login extends React.Component {
    
             state = {
                username: '',
                password: ''
             }  
    
             saveUsername = (event) => {
                this.setState({
                    username: event.target.value
                })
             }
    
             savePassword = (event) => {
                this.setState({
                    password: event.target.value
                })
             }
    
             handleSubmit = (event) => {
                event.preventDefault()//阻止表单的默认行为
                alert(`用户名：${this.username.value}，密码：${this.password.value}`)
             }
             
             render() {
                return (
                    <div>
                        <form  onSubmit={this.handleSubmit}>
                            用户名<input onChange = {this.saveUsername} type="text" name="username" />
                            密码<input onChange = {this.savePassword} type="password" name="password" />
                            <button>登录</button>
                        </form>
                    </div>
                )
             }
            }
            ReactDOM.render(<Login />, document.getElementById('app'));
        </script>
    ```

- 使用 高阶函数的方式 来优化 "不使用ref"

  - 高阶函数的定义

    - 一个函数的**入参**或**返回值**是一个函数,则该函数被称为高阶函数

  - ```jsx
    <script type="text/babel">
            //受控组件:不使用ref的写法
            class Login extends React.Component {
    
             state = {
                username: '',
                password: ''
             }  
    
             saveFormData = (key) => {
                
                return (event) => {
                    // 这里的key的中括号是ES6的语法糖,一个对象的属性名不是写死的是灵活的,就用中括号
                    this.setState({
                        [key]: event.target.value
                    })
                    //这就是函数的柯里化,函数里边套函数,每一层都有入参,所有的入参在最里层使用
                    //现在这个柯里化函数第一层使我们自己调用的,第二层是react给调用的,如果整个都是我们自己调用的,那写法就											是saveFormData(key)(event)
                }
             }
    
             handleSubmit = (event) => {
                event.preventDefault()//阻止表单的默认行为
                alert(`用户名：${this.state.username}，密码：${this.state.password}`)
             }
             
             render() {
                return (
                    <div>
                        <form  onSubmit={this.handleSubmit}>
                            用户名<input onChange = {this.saveFormData('username')} type="text" name="username" />
                            密码<input onChange = {this.saveFormData('password')} type="password" name="password" />
                            <button>登录</button>
                        </form>
                    </div>
                )
             }
            }
            ReactDOM.render(<Login />, document.getElementById('app'));
        </script>
    ```

  - 常见高阶函数有:Promise,setTimeout,数组的函数如`arr.map(s => {return s+1})`

- 不使用高阶函数的方式来优化"不使用ref"

  - ```jsx
     <script type="text/babel">
            //受控组件:不使用ref的写法
            class Login extends React.Component {
      
             state = {
                username: '',
                password: ''
             }  
      
             saveFormData = (key,event) => {
                this.setState({
                    [key]: event.target.value
                })
             }
      
             handleSubmit = (event) => {
                event.preventDefault()//阻止表单的默认行为
                alert(`用户名：${this.state.username}，密码：${this.state.password}`)
             }
             
             render() {
                return (
                    <div>
                        <form  onSubmit={this.handleSubmit}>
                            用户名<input onChange = {event => this.saveFormData('username', event)} type="text" name="username" />
                            密码<input onChange = {event => this.saveFormData('password', event)} type="password" name="password" />
                            <button>登录</button>
                        </form>
                    </div>
                )
             }
            }
            ReactDOM.render(<Login />, document.getElementById('app'));
    </script>
    ```

## 5.React的生命周期

### 5.1 旧版生命周期

- 基于 React 16.3 之前的版本

![react的旧版生命周期](../note/png/react的旧版生命周期.png)

1. 初始化阶段：由ReactDOM.render()触发--初次渲染
   1. constructor()
   2. componentWillMount()
   3. render()
   4. componentDidMount()  =======>常用 
        只在这个阶段写代码---如：请求数据、DOM操作、绑定事件、开启动画等。

2. 更新阶段：由组件的this.setSate()或父组件的render触发
   1. shouldComponentUpdate()
   2. componentWillUpdate()
   3. render()
   4. componentDidUpdate()

3. 卸载阶段：由ReactDOM.unmountComponentAtNode()触发
   1. componentWillUnmount()   ======>常用 
        只在这个阶段写代码---如：清除定时器、解绑事件、关闭动画等。

| 阶段         | 钩子函数                              | 备注                                                         |
| ------------ | ------------------------------------- | ------------------------------------------------------------ |
| 1.初始化阶段 |                                       |                                                              |
| 1.1          | constructor()                         |                                                              |
| 1.2          | componentWillMount()                  |                                                              |
| 1.3☆         | render()                              | 必用的一个钩子                                               |
| 1.4☆         | componentDidMount()                   | 常用,在这个阶段写代码---如：请求数据、DOM操作、绑定事件、开启动画等 |
| 2.更新阶段   |                                       | 由组件的this.setSate()或父组件的render触发                   |
| 2.1          | componentWillReceiveProps(props)      |                                                              |
| 2.2          | shouldComponentUpdate()               |                                                              |
| 2.3          | componentWillUpdate()                 |                                                              |
| 2.4          | render()                              | 必用的一个钩子                                               |
| 2.5          | componentDidUpdate(preProps,preState) |                                                              |
| 3.卸载组件   |                                       | 由ReactDOM.unmountComponentAtNode()触发                      |
| 3.1☆         | componentWillUnmount()                | 常用 ,在这个阶段写代码---如：清除定时器、解绑事件、关闭动画等 |

### 5.1 新版生命周期

- 基于react的17版本之后

![react的旧版生命周期](../note/png/react的新版生命周期.png)

| 阶段         | 钩子函数                                            | 备注                                                         |
| ------------ | --------------------------------------------------- | ------------------------------------------------------------ |
| 1.初始化阶段 |                                                     |                                                              |
| 1.1          | constructor()                                       |                                                              |
| ~~1.2~~      | ~~componentWillMount()~~                            |                                                              |
| 1.2          | static getDerivedStateFromProps(props, state)       | 几乎用不上,若state一直等于props时使用                        |
| 1.3☆         | render()                                            | 必用的一个钩子                                               |
| 1.4☆         | componentDidMount()                                 | 常用,在这个阶段写代码---如：请求数据、DOM操作、绑定事件、开启动画等 |
| 2.更新阶段   |                                                     | 由组件的this.setSate()或父组件的render触发                   |
| ~~2.1~~      | ~~componentWillReceiveProps(props)~~                |                                                              |
| 2.1          | shouldComponentUpdate()                             |                                                              |
| ~~2.3~~      | ~~componentWillUpdate()~~                           |                                                              |
| 2.2          | render()                                            | 必用的一个钩子                                               |
| 2.3          | getSnapshotBeforeUpdate(preProps,preState)          |                                                              |
| 2.4          | componentDidUpdate(preProps,preState,snapshotValue) |                                                              |
| 3.卸载组件   |                                                     | 由ReactDOM.unmountComponentAtNode()触发                      |
| 3.1☆         | componentWillUnmount()                              | 常用 ,在这个阶段写代码---如：清除定时器、解绑事件、关闭动画等 |

- 总结
  - 新生命周期主要是删掉了三个will--componentWillMount/componentWillReceiveProps/componentWillUpdate,新增了两个--getDerivedStateFromProps/getSnapshotBeforeUpdate

## 6.React的diffing算法

### 6.1 key的作用

- **简单来说**：key 是虚拟DOM对象的标识，在更新显示时 key 起着极其重要的作用。

- **详细来说**：当状态发生改变时，React 会比较新旧虚拟DOM，比较规则如下（重要）：

  > **旧虚拟DOM中找到了与新虚拟DOM相同的key：**
  >
  > 1. 若虚拟DOM的内容没变化，直接使用之前的真实DOM
  > 2. 若虚拟DOM的内容有变化，则生成新的真实DOM，替换掉之前的真实DOM

  > **旧虚拟DOM中未找到与新虚拟DOM相同的key：**
  >
  > 1. 生成新的真实DOM，替换掉原来的真实DOM

### 6.2 index 作为key时的弊端

1. 若对数据进行排序、删除等操作时，会引发没有必要的真实DOM更新，界面没有变化，但组件重新render
2. 如果元素只是增加、删除、移动，不涉及排序，可以使用index作为key
3. 如果只是静态展示数据，index也是可以的

### 6.3 怎么选择key？

1. 最好不要用index作为key，应该使用每条数据的唯一标识属性作为key，如id、手机号等，这样可以更高效地更新组件
2. 如果没有唯一标识属性，还是用index作为key

### 6.4 总结

1. key的稳定性和唯一性是React渲染时高效更新的关键
2. key的选择应优先考虑数据的唯一标识属性，其次才是index

## 7.react脚手架

### 7.1 初始化react脚手架

- 全局安装:`npm install -g create-react-app`,简写为 `npm i -g create-react-app`
- 切换到想要创建项目的目录,使用命令:create-react-app hello-react

- 常用命令介绍:

  | 命令 | 说明 |
  | :--- | :--- |
  | `yarn start` | 启动开发服务器，在开发模式下运行应用，支持热更新 |
  | `yarn build` | 构建生产环境版本，将应用打包到 build 文件夹，进行代码压缩和优化 |
  | ~~`yarn test`~~ | ~~运行测试套件，在交互式监视模式下启动测试运行器~~(几乎不会用) |
  | `yarn eject` | 弹出配置文件，将 webpack、Babel 等配置(这些重要配置本身是隐藏的)暴露出来,操作不可逆!这个操作一般也不会用 |

### 7.2 react脚手架目录介绍

- node_modules

  - 存放依赖的文件夹

- public : 存放静态资源,如页面,图标,图片等

  - ![初始化脚手架中public目录](../note/png/初始化脚手架中public目录.png)

  - favicon.ico : 网站图标

  - ☆**index.html** : 网站首页,整个网站只有一个html文件

    - ```html
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <!-- %PUBLIC_URL% 代表public文件夹的路径 -->
          <link rel="icon" href="%PUBLIC_URL%/favicon.ico" />
          <!-- 开启理想视口,用于移动端的适配 -->
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <!-- 用于配置浏览器页签+地址栏的颜色,仅支持安卓手机浏览器 -->
          <meta name="theme-color" content="#000000" />
          <!-- meta description 标签用于为网页提供简短的内容描述,搜索引擎会在搜索结果中显示这段描述,有助于提升SEO效果和吸引用户点击 -->
          <meta
            name="description"
            content="Web site created using create-react-app"
          />
          <!-- 用于网页添加到主屏幕后的图标的指定,仅支持苹果手机浏览器 -->
          <link rel="apple-touch-icon" href="%PUBLIC_URL%/logo192.png" />
          <!-- 应用加壳时的配置文件 -->
          <link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
         
          <title>React App</title>
        </head>
        <body>
          <!-- 若浏览器不支持JS,则显示该提示 -->
          <noscript>You need to enable JavaScript to run this app.</noscript>
          <div id="root"></div>
         
        </body>
      </html>
      ```

  - robots.txt : 爬虫规则文件

- src : 

  - ![初始化脚手架的src目录](../note/png/初始化脚手架的src目录.png)

  - ☆**App.js** : 定义了一个App的组件

  - App.css : 组件App的样式

  - ☆**index.js** : 重要!入口文件

    - ```javascript
      import React from 'react';//引入react核心库
      import ReactDOM from 'react-dom/client';//引入react拓展库
      import './index.css';//引入常用的css样式
      import App from './App';//引入组件App
      import reportWebVitals from './reportWebVitals';//与页面性能监控相关
      // react能帮你找到index.html的div#root
      const root = ReactDOM.createRoot(document.getElementById('root'));
      // App组件外边包一层React.StrictMode,用于检查组件的异常,一些语法的检查等
      root.render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
      
      // 记录页面性能相关
      reportWebVitals();
      ```

    - 

