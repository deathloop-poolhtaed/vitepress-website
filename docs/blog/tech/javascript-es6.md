---
title: JavaScript ES6+新特性详解
description: 深入了解ES6及后续版本的新特性和实际应用
date: 2026-01-15
tags: [JavaScript, ES6, 前端, 现代JavaScript]
---

# JavaScript ES6+新特性详解

ES6（ECMAScript 2015）及后续版本为JavaScript带来了许多强大的新特性，让代码更加简洁、易读和高效。

## let 和 const

### 块级作用域

```javascript
// var 的问题
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100); // 输出: 3, 3, 3
}

// let 解决方案
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 100); // 输出: 0, 1, 2
}
```

### const 常量

```javascript
const PI = 3.14159;
// PI = 3.14; // 错误：不能重新赋值

const user = { name: 'John', age: 30 };
user.age = 31; // 可以修改对象属性
// user = {}; // 错误：不能重新赋值对象
```

## 箭头函数

### 基本语法

```javascript
// 传统函数
function add(a, b) {
    return a + b;
}

// 箭头函数
const add = (a, b) => a + b;

// 单参数可省略括号
const square = x => x * x;

// 多行函数体
const greet = name => {
    const message = `Hello, ${name}!`;
    return message;
};
```

### this 绑定

```javascript
class Timer {
    constructor() {
        this.seconds = 0;
    }
    
    start() {
        // 箭头函数保持 this 绑定
        setInterval(() => {
            this.seconds++;
            console.log(this.seconds);
        }, 1000);
    }
}
```

## 模板字符串

```javascript
const name = 'World';
const age = 25;

// 基本用法
const greeting = `Hello, ${name}!`;

// 多行字符串
const html = `
    <div class="card">
        <h2>${name}</h2>
        <p>Age: ${age}</p>
    </div>
`;

// 表达式计算
const message = `Next year you will be ${age + 1} years old.`;

// 标签模板
function highlight(strings, ...values) {
    return strings.reduce((result, string, i) => {
        const value = values[i] ? `<mark>${values[i]}</mark>` : '';
        return result + string + value;
    }, '');
}

const highlighted = highlight`Hello ${name}, you are ${age} years old!`;
```

## 解构赋值

### 数组解构

```javascript
const numbers = [1, 2, 3, 4, 5];

// 基本解构
const [first, second] = numbers;

// 跳过元素
const [, , third] = numbers;

// 剩余元素
const [head, ...tail] = numbers;

// 默认值
const [a, b, c = 0] = [1, 2];

// 交换变量
let x = 1, y = 2;
[x, y] = [y, x];
```

### 对象解构

```javascript
const user = {
    name: 'John',
    age: 30,
    email: 'john@example.com',
    address: {
        city: 'New York',
        country: 'USA'
    }
};

// 基本解构
const { name, age } = user;

// 重命名
const { name: userName, age: userAge } = user;

// 默认值
const { name, phone = 'N/A' } = user;

// 嵌套解构
const { address: { city } } = user;

// 函数参数解构
function greetUser({ name, age }) {
    return `Hello ${name}, you are ${age} years old!`;
}
```

## 扩展运算符

### 数组操作

```javascript
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// 合并数组
const combined = [...arr1, ...arr2];

// 复制数组
const copy = [...arr1];

// 函数参数
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}

// 数组转换
const str = 'hello';
const chars = [...str]; // ['h', 'e', 'l', 'l', 'o']
```

### 对象操作

```javascript
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

// 合并对象
const merged = { ...obj1, ...obj2 };

// 复制对象
const copy = { ...obj1 };

// 覆盖属性
const updated = { ...obj1, b: 20, e: 5 };
```

## 类

### 基本语法

```javascript
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    // 静态方法
    static species() {
        return 'Homo sapiens';
    }
    
    // Getter
    get info() {
        return `${this.name} (${this.age})`;
    }
    
    // Setter
    set age(value) {
        if (value < 0) throw new Error('Age cannot be negative');
        this._age = value;
    }
}
```

### 继承

```javascript
class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    
    greet() {
        return `${super.greet()}, I'm in grade ${this.grade}`;
    }
}

const student = new Student('Alice', 16, 10);
console.log(student.greet());
```

## 模块系统

### 导出

```javascript
// math.js
export const PI = 3.14159;

export function add(a, b) {
    return a + b;
}

export class Calculator {
    multiply(a, b) {
        return a * b;
    }
}

// 默认导出
export default function subtract(a, b) {
    return a - b;
}
```

### 导入

```javascript
// 命名导入
import { PI, add, Calculator } from './math.js';

// 默认导入
import subtract from './math.js';

// 全部导入
import * as math from './math.js';

// 重命名导入
import { add as sum } from './math.js';

// 动态导入
async function loadMath() {
    const math = await import('./math.js');
    return math.add(1, 2);
}
```

## Promise 和 async/await

### Promise

```javascript
// 创建 Promise
const fetchData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;
            if (success) {
                resolve({ data: 'Hello World' });
            } else {
                reject(new Error('Failed to fetch'));
            }
        }, 1000);
    });
};

// 使用 Promise
fetchData()
    .then(result => console.log(result.data))
    .catch(error => console.error(error.message));

// Promise.all
Promise.all([fetchData(), fetchData(), fetchData()])
    .then(results => console.log('All completed', results))
    .catch(error => console.error('One failed', error));
```

### async/await

```javascript
// async 函数
async function getData() {
    try {
        const result = await fetchData();
        console.log(result.data);
        return result;
    } catch (error) {
        console.error('Error:', error.message);
        throw error;
    }
}

// 并行执行
async function getMultipleData() {
    try {
        const [data1, data2, data3] = await Promise.all([
            fetchData(),
            fetchData(),
            fetchData()
        ]);
        return { data1, data2, data3 };
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
```

## Map 和 Set

### Map

```javascript
const map = new Map();

// 设置值
map.set('name', 'John');
map.set('age', 30);
map.set(1, 'number key');

// 获取值
console.log(map.get('name')); // 'John'

// 检查键
console.log(map.has('age')); // true

// 遍历
for (const [key, value] of map) {
    console.log(`${key}: ${value}`);
}

// 转换为数组
const entries = [...map.entries()];
const keys = [...map.keys()];
const values = [...map.values()];
```

### Set

```javascript
const set = new Set();

// 添加值
set.add(1);
set.add(2);
set.add(2); // 重复值会被忽略

// 检查值
console.log(set.has(1)); // true

// 删除值
set.delete(2);

// 遍历
for (const value of set) {
    console.log(value);
}

// 数组去重
const numbers = [1, 2, 2, 3, 3, 4];
const unique = [...new Set(numbers)]; // [1, 2, 3, 4]
```

## 生成器函数

```javascript
function* numberGenerator() {
    let i = 0;
    while (true) {
        yield i++;
    }
}

const gen = numberGenerator();
console.log(gen.next().value); // 0
console.log(gen.next().value); // 1
console.log(gen.next().value); // 2

// 有限生成器
function* fibonacci(n) {
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) {
        yield a;
        [a, b] = [b, a + b];
    }
}

const fib = [...fibonacci(10)]; // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

## 新的数组方法

```javascript
const numbers = [1, 2, 3, 4, 5];

// find 和 findIndex
const found = numbers.find(n => n > 3); // 4
const index = numbers.findIndex(n => n > 3); // 3

// includes
console.log(numbers.includes(3)); // true

// Array.from
const arrayLike = { 0: 'a', 1: 'b', 2: 'c', length: 3 };
const array = Array.from(arrayLike); // ['a', 'b', 'c']

// Array.of
const arr = Array.of(1, 2, 3); // [1, 2, 3]

// flatMap (ES2019)
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.flatMap(arr => arr); // [1, 2, 3, 4, 5, 6]
```

## 对象增强

```javascript
const name = 'John';
const age = 30;

// 属性简写
const person = { name, age };

// 方法简写
const calculator = {
    add(a, b) {
        return a + b;
    },
    
    // 计算属性名
    [`multiply`](a, b) {
        return a * b;
    }
};

// Object.assign
const target = { a: 1 };
const source = { b: 2, c: 3 };
const merged = Object.assign(target, source);

// Object.keys, Object.values, Object.entries
const obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj));    // ['a', 'b', 'c']
console.log(Object.values(obj));  // [1, 2, 3]
console.log(Object.entries(obj)); // [['a', 1], ['b', 2], ['c', 3]]
```

## 可选链和空值合并 (ES2020)

```javascript
const user = {
    name: 'John',
    address: {
        street: '123 Main St'
    }
};

// 可选链
const city = user.address?.city; // undefined (不会报错)
const street = user.address?.street; // '123 Main St'

// 方法调用
const result = user.getName?.(); // 如果方法存在则调用

// 数组访问
const firstHobby = user.hobbies?.[0];

// 空值合并
const name = user.name ?? 'Anonymous';
const age = user.age ?? 0;

// 与逻辑或的区别
const count1 = 0 || 10;  // 10 (0 被认为是 falsy)
const count2 = 0 ?? 10;  // 0 (只有 null 和 undefined 才使用默认值)
```

## 最佳实践

1. **使用 const 和 let 替代 var**
2. **优先使用箭头函数**
3. **利用解构赋值简化代码**
4. **使用模板字符串进行字符串拼接**
5. **采用 async/await 处理异步操作**
6. **使用扩展运算符进行数组和对象操作**
7. **利用新的数组方法提高代码可读性**

## 浏览器支持

现代浏览器对ES6+特性的支持情况：

- **Chrome 51+**: 完全支持ES6
- **Firefox 54+**: 完全支持ES6
- **Safari 10+**: 完全支持ES6
- **Edge 14+**: 完全支持ES6

对于旧浏览器，可以使用Babel进行转译。

## 总结

ES6+为JavaScript带来了：

- 更简洁的语法
- 更强大的功能
- 更好的异步处理
- 更完善的面向对象支持
- 更灵活的模块系统

掌握这些特性将大大提升你的JavaScript开发效率和代码质量。

---

*更多JavaScript技巧和前端开发内容，请关注我的博客更新。*
