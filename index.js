"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//기본 타입
let age = 20;
let name = "taewon";
let isStudent = true;
console.log(age, name, isStudent);
// 배열 & 객체
let numbers = [1, 2, 3, 4, 5];
let fruits = ["apple", "banana"];
let user = {
    id: 1,
    name: "taewon",
    isAdmin: false,
};
console.log(user);
// any & unknown
let valueAny = 5;
valueAny = "Hello"; // 에러 없음
let valueUnknown = 10; //valueUnknown.toFixed(); 에러 발생 (타입 확인 필요)
// 튜플
let person = ["taewon", 27];
console.log(person);
const user1 = { id: 1, name: "Bob" };
const product1 = { id: 101, title: "Book" };
console.log(user1, product1);
//# sourceMappingURL=index.js.map