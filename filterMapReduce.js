const num=[1,2,3,4,5];

 let nn= num.forEach(n=>{
  console.log(n)
 })

console.log(nn)   //undefined
//! for each do not return value or store inside a variable


//~=========================filter,Map,Reduce=============================

Nums=[2,5,9,18,13];

const even = Nums.filter(e => e%2==0 )
console.log(even)

const mp=Nums.map(nm => nm*2)
console.log(mp)

//? ====Example========

const books = [
  {
    title: "Wings of Fire",
    genre: "Autobiography",
    publishYear: 1999,
    edition: 5
  },
  {
    title: "The Guide",
    genre: "Fiction",
    publishYear: 1958,
    edition: 3
  },
  {
    title: "Ignited Minds",
    genre: "Motivational",
    publishYear: 2002,
    edition: 4
  },
  {
    title: "Train to Pakistan",
    genre: "Historical Fiction",
    publishYear: 1956,
    edition: 2
  },
  {
    title: "The White Tiger",
    genre: "Drama",
    publishYear: 2008,
    edition: 6
  },
  {
    title: "Discovery of India",
    genre: "History",
    publishYear: 1946,
    edition: 8
  },
  {
    title: "Five Point Someone",
    genre: "Contemporary Fiction",
    publishYear: 2004,
    edition: 7
  },
  {
    title: "Malgudi Days",
    genre: "Short Stories",
    publishYear: 1943,
    edition: 5
  },
  {
    title: "The God of Small Things",
    genre: "Literary Fiction",
    publishYear: 1997,
    edition: 4
  },
  {
    title: "Rich Dad Poor Dad (Indian Edition)",
    genre: "Personal Finance",
    publishYear: 2016,
    edition: 9
  }
];

const userBooks= books.filter(bk=> bk.edition===4)
console.log(userBooks)

let userBook =books.filter(bk=>{ 
   return bk.edition===9 && bk.genre==="Personal Finance"

})
console.log(userBook)


const a=[12,15,20,25]

let total= a.reduce((acc,cv)=> acc+cv,0)
console.log(total)


//?========== small project ====================

const cart = [
  { name: "Laptop", price: 55000 },
  { name: "Headphones", price: 2500 },
  { name: "Keyboard", price: 1200 },
  { name: "Mouse", price: 800 },
  { name: "Monitor", price: 15000 },
  { name: "Speaker", price: 3000 }
];

const totalPrice = cart.reduce((acc,item)=>acc+item.price,0)
 console.log(totalPrice)