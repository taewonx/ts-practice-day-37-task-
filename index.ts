//기본 타입
let age: number = 20;
let name: string = "taewon";
let isStudent: boolean = true;
console.log(age, name, isStudent);

// 배열 & 객체
let numbers: number[] = [1, 2, 3, 4, 5];
let fruits: Array<string> = ["apple", "banana"];
let user: { id: number; name: string; isAdmin: boolean } = {
    id: 1,
    name: "taewon",
    isAdmin: false,
};
console.log(user);

// any & unknown
let valueAny: any = 5;
valueAny = "Hello"; // 에러 없음
let valueUnknown: unknown = 10; //valueUnknown.toFixed(); 에러 발생 (타입 확인 필요)

// 튜플
let person: [string, number] = ["taewon", 27];
console.log(person);

// interface & type
interface User {
  id: number;
  name: string;
}
type Product = {
  id: number;
  title: string;
};
const user1: User = { id: 1, name: "Bob" };
const product1: Product = { id: 101, title: "Book" };
console.log(user1, product1);


