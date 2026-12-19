// student="sihaam"{
//   age =20;
//    mojar="computer application"
//   grade :B
// }
// console.log(student);



// car ={
//    brand:  "tayotoo",
//     model: "corlla",
//     color:"blue",
//     year: 2023,
// }
// console.log(car.brand);
// console.log(car. color);


// book = {
//     title :"the green catsby",
//     author: "f, soott fitzgerald",
//     pages: 180,
//     genre: "fiction"
// };
// console.log(book["title"]);
// console.log(book["author"]);


// student ={
//     name: "sihaam",
//     age: 22,
//     mojar: "information Technology"

// };
// console.log(student);



// let student = {
//     name: "Amina",
//     major: "Data Science"
// };

// student.nationality = "Somali";
// student["phoneNumber"] = "0615555555";

// console.log(student);



//  customer = {
//     name: "Hodan",
//     phone: "0612345678",
//     city: "Mogadishu"
// };

// customer(Hargeysa["city"]),

// console.log(customer);

// let student = {
//     name: "Amina",
//     major: "Data Science"
// };

// student.nationality = "Somali";
// student["phoneNumber"] = "0615555555";

// console.log(student);

// let student = {
//     name: "Ahmed",
//     age: 22,
//     major: "Information Technology",

//     greet: function() {
//         console.log("Hello, my name is " + this.name);
//     }
// };

// student.greet();


// let bankAccount = {
//     holderName: "Mohamed",
//     balance: 2500,

//     showBalance: function() {
//         console.log(this.holderName);
//         console.log(this.balance);
//     }
// };

// bankAccount.showBalance();


// let product = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,

//     calculateTotal: function() {
//         return this.price * this.quantity;
//     }
// };

// console.log(product.calculateTotal());


// employee ={
//     name: "fatima",
//     position: " developer",
//     department: "iT",
//     slary:900,
// }
//     for(let key in  employee)
//     console.log(key +":" +employee[key])


// student = {
//     name: "Hassan",
//     age: 21,
//     mojar: "computer science",
//     grade: "A"
// };
// console.log(Object.keys(student));



// student = {
//     name: "Maryama",
//     age: 20,
//     mojar: "Date science",
//     grade: "B"
// };
// console.log(Object.values(student));


// product = {
//     name: "phone",
//     price: 350,
//     category: "electronics",
//     stock: 20
// };
// console.log(Object.entries(product));




// student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"]
// };

// console.log(student.name);
// console.log(student.courses);

//  employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"]
// };

// console.log(employee.name);
// console.log(employee.skills);


//  restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"]
// };

// console.log(restaurant.name);
// console.log(restaurant.menu[0]);
// console.log(restaurant.menu[3]);



// let student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"]
// };

// student.courses.push("NLP");
// student.courses[3] = "SQL";

// console.log(student);





//  student = {
//     name: "Abdullahi",

//     address: {
//         city: "Mogadishu",
//         district: "Hodan",
//         street: "Makaar"
//     }
// };

// console.log(student.name);
// console.log(student.address.city);



// customer = {
//     name: "Khadra",

//     account: {
//         accountNumber: "ACC5001",
//         accountType: "Savings",
//         balance: 3200
//     }
// };

// console.log(customer.name);
// console.log(customer.account.balance);



//  employee = {
//     name: "Hassan",
//     position: "IT Manager",

//     contact: {
//         phone: "0611122334",
//         email: "hassan@company.com"
//     }
// };

// employee.contact.phone = "0619999999";

// console.log(employee.contact);


//  student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],

//     address: {
//         city: "Mogadishu",
//         district: "Wadajir"
//     }
// };

// console.log(student.name);
// console.log(student.courses[1]);
// console.log(student.address.city);





// let product = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],

//     supplier: {
//         name: "SomTech",
//         country: "Somalia"
//     }
// };

// console.log(product.name);
// console.log(product.features);
// console.log(product.supplier.name);



// function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
// }

// let student1 = new Student("Ali", 20, "Computer Science");

// let student2 = new Student("Amina", 22, "Data Science");

// console.log(student1);
// console.log(student2);


// class Car {
//     constructor(brand, year) {
//         this.brand = brand;
//         this.year = year;
//     }

//     showInfo() {
//         console.log(this.brand, this.year);
//     }
// }

// let car1 = new Car("Toyota", 2022);

// let car2 = new Car("BMW", 2024);

// car1.showInfo();
// car2.showInfo();



//  jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

//  student = JSON.parse(jsonData);

// console.log(student.name);
// console.log(student.courses);

// student.university = "Jamhuriya University";

//  newJSON = JSON.stringify(student);

// console.log(newJSON);












