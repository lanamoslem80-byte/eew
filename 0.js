// //1
// consol.log("hello"); //للطباعة في الكونسول

//         var name = "lana";     //عرفت متغير

//         console.log(name); // name يطبع قيمة ال

//         name = ("nada");    // اسناد قيمة تانية للمتغير المعرف قبل 

//         console.log(name);  // يطبع القيمة الثانية 

//         var num = 100;
//         console.log(num); //100
//         num = 10;
//         console.log(num); //10

//         var out = ("name");
//         console.log(out);
//         console.log(out);
//         console.log(out);
//         console.log(out); //فيني اطبع الجملة اكتر من مرة مافي مشكلة 

//         var x = 10 + 10;
//         console.log(x);  //20

//         var y = 20 - 10;
//         console.log(y);  //10

//         var z = 25 / 5;
//         console.log(z);  //5

//         var resuly = x * y;
//         console.log(result);  //200

//         var m = 12;
//         m++;  //13      القديمة + 1
//         m += 1; //14      كمان القديمة +1
//         console.log(m);//14     تطبع اخر قيمة مخزنة 


//         var h = "hello";
//         console.log(h + "world");     //hello world
//         console.log(h);   //hello

//         var number1 = 10;
//             var number2 = 4;

//         var sum = number1 + number2;   //14
//         var sub = number1 - number2;   //6
//         var mult = number1 * number2;  //40
//         var div = number1 / number2;   //2.5
//         var mod = number1 % number2;   //2

// var message = `first number is : ${number1} and second number is : ${number2}`;
// document.getElementById("result").innerHTML = message;


// console.log(message);

// var age = 10;
// console.log(typeof oge);  //number  بعرف نوع المتغير

// var name = "lana";
// console.log(name);  //lana
// console.log(typeof name);    //string

// var title = "hello world";
// console.log(title.substring(1, 5));  // ello 
// console.log(title.length);  //11
// console.log(title.toUpperCase());  //HELLO WORLD
// console.log(title.toLowerCase());  //hello world
// console.log(title.replacs("l" , "r"));   //herlo world
// console.log(title.replacs("hello" , "r"));   // r world

// console.log(title.charAt(0));  // h
// console.log(title.charAt(5));  //space
// // طريقة تانية لاستخدام هدول العمليات
// var title = "hello world";

// var all = title.toUpperCase(); 
// console.log(all);  //HELLO WORLD

// var ell = all.replacs("O" , "y");
// console.log(ell);  // HELLy WORLD

// var rel = all.split("");
// console.log(rel); //["h" , "e" , "l"....الخ].reverse() ابيعكس المصفوفة 
// //  reverse().join()   split عكس ال join

// var text = "hello world hello hello";
// var tyy = text.replacsAll("hello" , "hi");
// console.log(tyy);  //hi world hi hi

// //2

// var x = 10;
// var y = 20;
// var z = x + y;
// console.log(z); //30

// var x1 = "10";
// var y1 = "lana";
// var z1 = x1 + y1;
// console.log(z1);  //10lana

// console.log(isNaN(z1)); //true
// console.log(isNaN(z)); //false

// console.log(Math.min(x,y)); //x  اصغر قيمة
// console.log(Math.max(x,y)); //y  اكبر قيمة

// var xo = true;
// var x = 10;
// var y = 20;
// console.log(typeof xo);  //boolean
// console.log(x > y);  //false
// console.log(x < y);  //true

// console.log((x = y));  // اسناد قيمة 
// console.log(x == y);  // فحص هل تساوي

// console.log(xo == true);  //true
// console.log(boolean(x) == true);  //true محققة بشكل افتراضي

// var xp = 10;
// console.log(xp > 5 && xp > 90);  //false  لازم الشرطين يكونو محققين
// console.log(xp > 5 || xp > 90);  //true   تحقق شرط واحد يكفي

// var hh = xp > 5 && xp > 90;
// console.log(!hh); //true    تعني نفي   !


// var ff = "10";
// var ee = "20";
// console.log(ff + ee);  //1020

// console.log(Number(10) + Number(20));  //30   حولت النمط من نص لرقم
// console.log(typeof ff);  //string
// ff = Number(10);  //number    خزنت قيمة الرقم داخل المتغير يعني تحول نمطه لرقم


// var fff = 10;
// var eee = 20;
// console.log(fff + eee);  //30
// console.log(fff.toString() + eee.toString());  //1020   حولت النمط من رقم لنص

// var age1 = 70;
// if (age1 >= 50){
//     console.log("age1" + age1);
// }

// var age2 = 50;
// if (age2 > 50){
//     console.log("man is old " + age2);
// }else if (age2 == 50){
//     console.log("man is young " + age2);
// }else{
//     console.log("man is very young " + age2);
// }

// var heal = "strong";
// switch (heal) {
//     case "strong":
//         console.log("your heal is good");
//         break;
//     case "weak":
//         console.log("your need healp");
//     default:
//         console.log("good");
//         break;
// }


// var st = "yar";
// var st1 = "yar1";
// var st2 = "yar2";
// var st3 = "yar3";
// document.getElementById("set").innerHTML= st     // اذا طبعت هيك رح تضهر فقط اخر طباعة بما انو عم نطبع بنفس الاي دي 
// document.getElementById("set").innerHTML+= st1   // هي رح يطبع كل الطباعات  
// document.getElementById("set").innerHTML+= st2
// document.getElementById("set").innerHTML+= st3

// // index        0    1    2    3    4
// var student = ["l", "h", "i", "w", "o"];  
// document.getElementById("set").innerHTML= student
// console.log(student);
// console.log(student.length);  // طول المصفوفة والي هي 5
// console.log(student[0]);  // l  index=0 قيمة العنصر الي ال
// console.log(student[3]);  // w

// student.push("a");  // بعمل اضافي للعنصر بحطه اخر عنصر بالمصفوفة
// // l,h,i,w,o,a
// student[1] = "x";  // x ب h استبدل ال 
// //  l,x,i,w,o
// student,pop();  // بحذف اخر قيمة بالمصفوفة
// // l,h,i,w,o
// student.splice(2);  //حذف العنصر المحدد وكل شي بعده بالمصفوفة
// // l,h
// student.splice(2, 2);  // حذف العنصر المحدد + حذف عنصرين بس
// // l,h,o
// student.splice(2, 2 , "s"); // s يحذف المحدد وبحط بدالون 
// // l,h,s,o
// student.splice(2, 2 , "s" , "c");  // c نفس الي قبل وبضيف كمان بدال المحذوف
// // l,h,s,c,o



// // 3

// var arr = [1,2,3,4,5,6,7,8,9];
// console.log(Array.isArray(arr));   // true         يفحص اذا كان المتغير مصفوفة ام لا
// console.log(arr.indexOf(2));   //1            الرقم index رجع
// arr.shift();  //  حذف اول عنصر
// arr.unshift(11);  //  اضافة القيمة المحددة

// document.getElementById("get").addEventListener("click", function () {
//     console.log("click");
//     var num1 = 10;
//     var num2 = 4;
//     var message = `first num : ${num1} and second num : ${num2}`;
//     document.getElementById("set").innerHTML= message;
//     console.log(message);
// });

// document.getElementById("get").addEventListener("click", function () {
//     console.log("click");
//     var wee = document.getElementById("w").value;
//     var hee = document.getElementById("h").value;
//     console.log(wee, hee);
//     var bii = wee / (hee * hee);
//     console.log(bii);
//     document.getElementById("b").innerHTML= bii;
//     if (bii < 18){
//         document.getElementById("n").innerHTML=`نحيف`;
//     }else{
//         document.getElementById("n").innerHTML=`سمين`;
//     }
// });


// for (var num = 0; num <=10; num++) {
//     console.log("10 * " + num +"=" +(num*10));  // جدول ضرب 10
// }


// var name= "lanamoslem"
// for (var x = 0; x < name.length; x++) {
//     console.log(name[x]);
// }

// for (var i of name){   
//     console.log(name[i]);
// }

// document.getElementById("sub").addEventListener("click", function () {
//     var text = document.getElementById("string").value;
//     var resultHTML = "";
//     for(vae char of text){
// // مع المحافظة على القيم السابقة مخزنة resultHTML هو احد الاحرف خزنها داخل المتغير  text اذا كان ال
//         if (char == "a" || char == "e" || char == "i") {
//             resultHTML += `<h1> ${char} </h1>`;
//         }else{
// // اذا ماكانت وحدة من الاحرف تخزن بشكل عادي
//             resultHTML += `${char} <br>`;
//         }
//     }
// document.getElementById("result").innerHTML = resultHTML;
// console.log(text);    
// });


// var school = ["t.yara","t.ahmad","khald","omar","jaber"];
// for (var numindex = 0; numindex < school.length; numindex++) 
//     if (school[numindex][0] == 't'){
//         document.getElementById("school").innerHTML += school[numindex];
//     }

// var school1 = ["ddd","sss","eee","www","qqq"];
// for (var nindex = 0; nindex < school1.length; nindex++) {
//     document.getElementById("school1").innerHTML +=school1[nindex] + "--";   
// }
// document.getElementById("see").addEventListener("click", function () {
//     var name = document.getElementById("stu").value;
//     var found = falsr;
//     for (var st of school1) {
//         if (name === st){
//             found = true;
//             break;
//         }        
//     }
//     if (found == true){
//         document.getElementById("result").innerHTML = `${name} is in the school`;
//     }else{
//         document.getElementById("result").innerHTML = `${name} is not in the school`;
//     }
// }) // رح تنعرض المصفوفة ولما اعمل بحث على اسم موجود فيها بطبع اول عبارة واذا الاسم مو موجود بالمصفوفة بطبع تاني عبارة




// 4

// let text = "js";
// for (let char of text) {
//     if (char === "a") {
//         continue;   // اتجاهل القيمة المحددة
//     }    
//     if (char === "s") {
//         break;  // بس توصل للقيمة المحددة وقف 
//     }
//     console.log(char);
// }


// for (var i = 1; i <= 5; i++) {
//     if (i === 5) {
//         break;
//     }  
//     if (i === 2) {
//         continue;
//     }
//     console.log(i);  // 1,2
// }


// var i = 11;
// console.log("from while");
// while (i <= 10) {
//     console.log(i);
//     i = i+1;
// }   // يطبع فقط الجملة لان الشرط غير محقق فلن يتنفذ


// var i = 11;
// console.log("from do while");  // تطبع على الاقل مرة واحدة
// do {
//     console.log(i);
//     i = i+1;
// }while (i <= 10);  // تطبع الجملة بعدها قيمة المتغير بعدها يدخل لفحص الشرط


// var student = [
//     ["aaa","bbb","ccc","ddd"],  // indext = 0
//     ["eee","fff","ggg","hhh"],  // indext = 1
//     ["iii","jjj","kkk","lll"],  // indext = 2
// ];
    
// console.log(student);
// console.log(student[1])  // array 1 >> indext = 1
// console.log(student[2][1]);   //  indext السطر 2 , indext العمود 1
            
// for (var i = 0; i <= student.length; i++) {
//     document.getElementById("h").innerHTML += 
//     "class" +(i) +"</br>" +student[i] +"</br>";
// }

// for (var i = 0; i < student.length; i++) {
//     var curr = student [i]; // تخزين كل سطر من المصفوفة داخل هاد المتغير    
//     document.getElementById("h").innerHTML += 
//     "</br>" + `<h1> class ${i + 1}</h1>`;
//     for (var j = 0; j < curr.length; j++) {
//         var curre = curr[j];  // تخزين اعمدة
//         document.getElementById("h").innerHTML +=
//         curre + "-- " + "</br>" ;
//         console.log(j);
//     }
// }


// function prin() {
//     console.log("hello");
//      console.log("welcom");
//       console.log("how are you");
// }
// prin();


// function print(name) {   // string مو شرط يكون name  عم يستنى اضيف قيمة
//     console.log("hello " + name);
// }
// print("nour");
// print(10);


// function num(number) {
//     var result = number * number;
//     console.log(result)
// }
// num(9);
// num(3);



// function num(number = 14 , number1 = 15) {
//     var result = number * number1;
//     console.log(result)
// }
// num();


// function number(num1 = 10 , num2 = 67) {
//     var result = num1 * num2;
//     return result;
// }
// var x = number(); 
// console.log("the result is: " + x);


// function text(x, c, s) {
//     console.log("hh");
// }
// var x = text;
// x();


// var y = function () {
//     console.log("hhh");
// };
// y();   // واسندته للتابع y عملت متغير


// console.log(y.name);   // y
// console.log(x.name);   // text
// console.log(x.length);  // 3
// console.log(y.length);  //0


// function call(fun) {
//     console.log("asasas");
//     fun();  // شغلت القيمة الي ناطرها مني
// }
// call(y);  // asasas و hhh


// setTimeout(function() {    // ينفذ بعد مرور 3 ثواني على التنفيذ مرة وحدة
//     console.log("lana almoslem");
// }, 3000);  // 3 seconds

// setInterval(function() {    // بعد مرور 3 ثواني ينفذ مرة وينتظر كمان مرور 3 ثواني وينفذ مرة تانية
//     console.log("tarmize");
// }, 3000);


// var arr = [20, 30, 40, 50];
// arr.forEach(function (element) {
//     console.log(element * 20);
// });

// var z = () => {
//     console.log("ghgbjh");   
// };
// z();



// 5


// var arr =[10, 20, 30, 40, 50];

// var myArry =[];
// for (element of arr) {  // element وظيفته بدور على عناصر المصفوفة واحد واحد
//     myArry.push(element * 10);
// }
// console.log(myArry);   // 100,200,300,400,500

// let myArry = arr.map(function (element) {   // map تدور على الاعناصر نفس شغل الفور 
//     return element * 10;
// });
// console.log(myArry);   // 100,200,300,400,500

// let myArry = arr.filter(function(element){  // filter يفحص ويرجع اما صح او خطأ
//     if (element>35) {
//         return true;
//     }else{
//         return false;
//     }
// })
// console.log(myArry);   // 40,50

// var total = arr.reduce(function (prevvalue, current) {  // reduce ابيضرب كل عناصر المصفوفة ببعضها
//     return prevvalue * current;  // فينا نغير العملية مثلا جمع او طرح الخ
// });
// console.log(total);  // 12000000

// html الطباعة في صفحة ال
// //1
// document.getElementById("tt").innerHTML = "lana";
// //2
// // الرقم 1 بدل اذا اكتر من عنصر له نفس اسم الكلاس ياخد اول واحد مثلا او هو بحدد رقم الاندكس
// document.getElementsByClassName("uu")[1].innerHTML = "moslem";  // نوصل للعنصر من خلال اسم الكلاس
// //3
// document.getElementsByTagName("h1")[0].innerHTML = "ashiq";  // نوصل للعنصر من اسمه (نوعه)
// //4
// // نوصل للعنصر انبوت للاتربيوت فاليو واعدل عليها
// document.getElementsByTagName("input")[0].setAttribute("value", "submit")
// //5
// document.getElementById("tt").style.dackgroundColor = 'red'; // تعديل تنسيقات العنصر


// let student = { // دليل على وجوت اوبجكت وهو اله مفتاح وقيمة للمفتاح هاد
//     firstname : "lana",
//     lastname : "moslem",
//     age : "20", 
//     year : 2026,
//     printfullname: function () {  // عادي اذا كانت الفاليو عبارة عن دالة
//         console.log(this.firstname + " " + this.lastname); // this بتخليني اوصل للاتربيوت الي داخل نفس الاوبجكت
//     },
// };
// student.printfullname();
// console.log(student.firstname); 

// function printname(st) {
//     console.log(st.age);  // 20
// }
// printname(student);   // student هي st قيمة 

// student.age = "23";  // صار تعديل للقيمة
// student.grade = "A+";
// console.log(student.age);  // 23
// console.log(student.grade);  // A+




let student = [
    {
        firstname: "lana",
        lastname:"moslem",
        age:"20",
        year:2006,
        printfullname: function () {
            console.log(this.firstname + " " + this.lastname);
        },
    },
    {
        firstname: "rawan",
        lastname: "khalifprintfullnameeh",
        age: "22",
        year: 2026,
        printfullname: function () {
            console.log(this.firstname + " " + this.lastname);
        },
    },
     {
        firstname: "nada",
        lastname: "moslem",
        age: "52",
        year: 2027,
        printfullname: function () {
            console.log(this.firstname + " " + this.lastname);
        },
    },
];
console.log(student);
console.log(student[0]); // object
console.log(student[1].age); // rawan
console.log(student[1].printfullname); // rawan khalifprintfullnameeh




















