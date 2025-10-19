//                TYPESCRIPT COURSE
//                ChatGpt + Oleksandr Boziyev Rakovskyy


//                Вступ до TypeScript

//TypeScript — це надбудова над JavaScript, яка додає сувору статичну типізацію.

//Головна мета — допомогти розробникам писати більш надійний код і знаходити помилки ще на етапі розробки, а не під час виконання.

//Основна ідея TypeScript:
//•	Ми пишемо код майже так само, як у JavaScript, але додаємо анотації типів.
//•	Компілятор (tsc) перевіряє типи та трансформує код назад у чистий JavaScript.
//•	Тобто TypeScript не замінює JS, а робить його безпечнішим та зручнішим у великих проєктах.

// Основні переваги
//1.	Раннє виявлення помилок
// Помилки видно ще до запуску програми.

//2.	Зручність у редакторі
//IDE розуміє типи, підказує методи, надає автодоповнення.

//3.	Жива документація
//Типи одразу пояснюють іншим розробникам, що очікує функція.

//4.	Масштабованість
//Великі проєкти простіше підтримувати, якщо все типізовано.


//                Interface and Type 

//interface practice
interface User{
    name: string,
    age: number,
    isAlive?: boolean
}
//extends
interface Work extends User{
    job: string,
    salary: number
}
//mergeng
interface Work{
    company: string
}
const person: Work = {name: 'Alehandro', age: 230, isAlive: false, job: 'Painter', salary: 2000000, company: 'Bower&Wilkins'}

//type practice

type Person = {
    id:number,
    name:string
}
//union
type ID = number | string
let id1: ID = 123
let id2: ID = 'abc'
//intersaction 
type Male = {name: string}
type Employee = Person & {salary:number}
//tuple
type Point = [number, string]

//                Interface and Type
//                       TASKS

//task 1
interface Car{
    brand: string,
    year: number,
    electric?: boolean
}
const c: Car = {brand: 'Mersedes-Benz', year: 2008, electric: false}

//task 2
type C = number | string
const CI1: ID = 789000
const CI2: ID = 'Mersedes-Benz SLR MacLaren'

//task 3
interface Animal {
    name: string
}
interface Dog extends Animal {
    breed: string
}

//                      Types

//Basic Types
let num: number = 10
let str: string = 'abc'
let bool: boolean = true
let n: null = null
let und: undefined = undefined
let a: any = 1233 // плохой пример!!!

//Tuples and Arrays
let arr: number[] = [1,2,3]
let tup: [string, number] = ['abc', 1]

//Union
let id: string | number
id = 123
id = 'abc'

//Literal Types
type Direction = 'left' | 'right' | 'up' | 'down'
let move: Direction = 'left'

//Enum
enum Role{
    Admin,
    User,
    Developer,
}
let r: Role = Role.Admin

//Function Types
type MyFn = (a: number, b: number) => number
const add: MyFn = (x, y) => x + y

//never vs any vs Unknown 
	//•	any — отключает проверку типов.
	//•	unknown — «неизвестный тип», требует проверки.
	//•	never — «никогда не произойдёт».

//never
function fail(msg: string): never{
    throw new Error(msg)
}

//Type inference (автоматическое выведение)
let x = 10 // TypeScript понял: number
let y = 'abc' // TypeScript понял: string

//                       Types
//                       TASKS

//task 1
type Direct = 'north' | 'east' | 'south' | 'west'
let fly: Direct = 'west'

//task 2
enum Status{
    Loading,
    Success,
    Error,
}
let s: Status = Status.Loading

//task 3
let p : [string, number] = ['Alex', 18]

//                      Generics
function identify<T>(value: T): T{
    return value
}
const numb = identify<number>(5)
const stri = identify('cba')
//                  Generics в функциях
function firstElement<T>(arr: T[]): T | undefined{
    return arr[0]
}
const nums = firstElement([1, 2, 3]) // T = number
const strs = firstElement(['a', 'b', 'c']) // T = string
//               Ограничения (extends)  
function lengthof<T extends {length: number}>(x: T): number{
    return x.length
}
lengthof('hello') // 5
lengthof([1, 2, 3]); // 3
// lengthOf(123); ❌ ошибка (нет length)
//           Generics в интерфейсах и типах 
interface Box<T>{
    value: T
}
const box1: Box<number> = {value: 42}
const box2: Box<string> = {value: 'abv'}
//               Несколько параметров
function mergeg<T, U>(a: T, b: U): T & U{
    return {...a, ...b}
}
const pers = mergeg({name: 'Alice'}, {age: 238})// тип: { name: string; age: number } 
//       Встроенные утилиты (все на дженериках)
//	•	Partial<T> — делает все поля опциональными.
//	•	Readonly<T> — делает все поля readonly.
//	•	Pick<T, K> — берёт только указанные поля.
//	•	Omit<T, K> — убирает указанные поля.
//	•	Record<K, V> — объект, где ключи K, значения V.
interface Userer {
  id: number;
  name: string;
  email: string;
}

type UserPreview = Pick<Userer, "id" | "name">;

//           Utility Types

// Partial<T> — делает все поля опциональными.
type Userio = {id: number, name: string, email?: string}
type UserPatch = Partial<Userio> // { id?: number; name?: string; email?: string }

// Required<T> — делает все поля обязательными.
type SolidUser = Required<Userio> // { id: number; name: string; email: string }
// Readonly<T> — запрещает изменять поля.
function freezeUser(u: Userio): Readonly<Userio>
{return u}// freezeUser(u).name = 'x' // ошибка

// Pick<T, K> — выбрать часть полей.
type UserPublic = Pick<Userio, 'id' | 'name'>

// Omit<T, K> — исключить поля.
type UserSecret = Omit<User, 'email'>

// Record<K, T> — объект “ключ-значение” с заданными ключами.
type Roles = 'admin' | 'user'
type Permissionss = Record<Roles, string[]>// { admin: string[]; user: string[] }

// Exclude<T, U> — убирает из T то, что пересекается с U.
type A = 'a' | 'b' | 'c'
type B = Exclude<A, 'b'> // 'a' | 'c'

// Extract<T, U> — оставляет только пересечение.
type Ca = Extract<A, 'b' | 'x'>

// NonNullable<T> — убирает null | undefined.
type Maybe<T> = T | null | undefined
type Strict<T> = NonNullable<Maybe<T>>

// Uppercase<T> / Lowercase<T> / Capitalize<T> / Uncapitalize<T>
type S = 'hello world!'
type U = Uppercase<S> // HELLO WORLD

// Awaited<T> — разворачивает промис/thenable.
type Res = Awaited<Promise<number>>

//              Narrowing (сужение типов)
// Главная идея: из широкого типа (например, string | number) шагами логики/проверок сузить до конкретного (string или number). TS отслеживает контроль потока и типовые предикаты.

//type of
function printValue(x: string | number){
    if(typeof x === 'string'){
        console.log(x.toUpperCase()) // точно string
    }
    else{
        console.log(x.toFixed(2)) // тут точно number
    }
}

// Проверка на null/undefined

function greet(name?: string){
    if(name){
        return 'Hello, '+ name.toUpperCase()
    }
    return 'Hello, guest'
}

// in — проверка наличия свойства
type Cat = {meow: () => void}
type Doggy = {bark: () => void}
function talk(animal: Cat | Doggy){
    if('meow' in animal){
        animal.meow() // Cat
    }else{
        animal.bark() // Dog
    }
}

// instanceof

function logDate(d: Date | string){
    if(d instanceof Date){
        console.log(d.getTime()) // Date
    }else{
        console.log(Date.parse(d)) // string
    }
}

// Дискриминирующий union + switch
type Shape = {kind: 'circle'; radius: number} | {kind: 'square'; size: number}
function area(shape: Shape) {
    switch(shape.kind){
        case 'circle': return Math.PI * shape.radius ** 2
        case 'square': return shape.size * shape.size
    }
}

// Пользовательский type guard (x is ...)
function isCatty(a: Cat | Dog): a is Cat{
    return (a as Cat).meow !== undefined
}

//                Модули и Namespace
// 👉 В TypeScript код можно организовать двумя способами:

// Namespace (устаревающий способ, но ещё встречается)
// Это как “коробка”, где лежат функции/типы. Подходит для больших файлов без сборщиков.

namespace Utils{
    export function sum(a: number, b: number){
        return a + b
    }
}

console.log(Utils.sum(2, 3))

//	•	export делает функцию доступной снаружи.
//  •	Используется редко, в старых проектах.

//           Модули (современный способ)
//Каждый .ts файл — это модуль. Чтобы использовать код в другом файле — экспортируем и импортируем.

// math.ts - (example)
export function summy(a: number, b:number){
    return a + b
}
// app.ts - (example)

// import { sum } from "./math";
console.log(summy(5, 7));

//	•	export default — один главный экспорт:

// logger.ts - (example)
export default function log(res: string){
    console.log(res)
}

// app.ts - (example)
//import log from './logger'
log('hi')

//          Работа с внешними библиотеками
// 👉 В TS можно подключать любые библиотеки из npm (lodash, axios, и т.д.).

// Установка

//          npm install lodash
// первая команда — сама библиотека

//          npm install --save-dev @types/lodash
// вторая — её типы для TypeScript (если они есть)

// Использование

import _ from 'lodash'
const numss = [1,2,3,4,5]
console.log(_.shuffle(numss)) // перемешает массив

// Если типовых описаний нет
// Иногда у библиотеки нет @types/.... Тогда можно:

// Создать *.d.ts файл с описанием.

//declare module "cool-lib" { 
//    export function hello(): void
//}

// Использовать any (плохо, но работает):
//const lib: any = require("cool-lib");

// Работа с default и named export

// named exports
//import { shuffle } from "lodash";

// default export
//import express from "express";