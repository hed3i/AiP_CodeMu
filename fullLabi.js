/*


//Основы------------------------------------------------------------------

alert('text');

let x;
let num = x;
x = 123;

let a = 1;
alert(a);

let b = x;
let z, c;
z = 1;
x = 2;
c = 3;

let s = 10;
alert(s);
s = 20;
alert(s);

let d = 1 + 2 + 3;
alert(d);
alert(a + z);
alert(a - z);
alert(a * z);
alert(a / z);

let result = a + z;
alert(result);
let result2 = a + z + 3;
alert(result2);

let g = 7;
let result3 = result2 + g;
alert(result3);

let k = 0.7;
let v = 1.5;
let result4 = k + v;
alert(result4);

let a1 = -1;
let a2 = 1;
alert(a1);
alert(-a2);
alert(g % v);
alert(2 ** 10);

let familya = 'mitryushin';
alert(familya);

let str = '!!!'
alert(str);

let java = 'script';
alert('java' + java);

let world = 'hello';
let hello = 'world';
alert(world + ' ' + hello);

alert('java'.length);

str = `a
b
c`;
alert(str);

let b1 = true;
let b2 = false;
alert(b1, b2);

alert(Number(java) * Number(hello));

alert(10 / 0, -10 / 0);

const PI = 3.14;

let R = 3;
alert(2 * PI * R);

let a_str = '10';
let b_str = '20';
alert(Number(a_str) + Number(b_str));

let a_num = '2';
let b_num = '3';
alert(+a_num + +b_num);

let num23 = parseInt('12px');
alert(num23);

let num33 = parseFloat('12.5px');
alert(num33);

let px1, px2, px3, px4, px5, px6;
px1 = 5;
px2 = 6;
px3 = 11.5;
px4 = 12.5;
px5 = 'px';
alert(px1 + px2, px3 + px4);

let res8;
res8 = px3 + px4 + px5;
alert(res8);

let num1222 = 1;
let num222 = 2;
alert(String(num1222) + String(num222));

let num876 = 1345;
alert(String(num876).length);

let num654 = 1235;
alert(String(num654).length);
alert(String(num876).length + String(num654).length);

let str111 = 'abcde';
alert(str111[0]);
alert(str111[2]);
alert(str111[4]);
alert(str111[4] + str111[3] + str111[2] + str111[1] + str111[0]);

let sssss = 3;
alert(str111[sssss]);

let str521 = 'abcde';
let last = str521.length - 1;
alert(str521[last]);
last = str521.length - 2;
alert(str521[last]);
last = str521.length - 3;
alert(str521[last]);

let test = '12345';
alert(Number(test[0]) + Number(test[1]) + Number(test[2]) + Number(test[3]) + Number(test[4]));
alert(Number(test[0]) * Number(test[1]) * Number(test[2]) * Number(test[3]) * Number(test[4]));
alert(test[4] + test[3] + test[2] + test[1] + test[0]);

num = 47;
num += 7;
num -= 18;
num *= 10;
num /= 15;
alert(num);

let name2 = prompt('Ваше имя?');
alert(name2);

let num22221 = prompt('Введите первое число');
let num22222 = prompt('Введите второе число');
alert(Number(num22221) + Number(num22222));

let P = prompt('Введите сторону квадрата');
alert(Number(P) * 4);
alert(Number(P) ** 2);

document.write('text');
document.write('<i>text</i>');

let str1463 = 'text';
document.write(str1463);
document.write('1<br>');
document.write('2<br>');
document.write('3<br>');

alert(60 * 60 * 60 * 24);
alert(60 * 60 * 60 * 24 * 30);
alert(60 * 60 * 60 * 24 * 30 * 12);
alert(60 * 60 * 24);
alert(60 * 60 * 24 * 30 * 12);


//Массивы----------------------------------------------------------------------

let arr1 = ['a', 'b', 'c'];
let arr2 = [1, 2, 3];
alert(arr2[0], arr2[1]);
alert(arr2[0] + arr2[1] + arr2[2]);
alert(arr1[0] + '+' + arr1[1] + '+' + arr1[2]);

alert(arr1.length);
alert(arr1[arr1.length - 1]);

arr1[0] = 'c';
arr1[1] = 'b';
arr1[2] = 'a';

arr2[0] += 3;
alert(arr2);
arr2[1]++;
alert(arr2);

let arr3 = [];
arr3[0] = 1;
arr3[1] = 1;
arr3[3] = 1;
arr3[4] = 1;
arr3[5] = 1;

let arr4 = [];
arr4[3] = 'a';
arr4[8] = 'b';
alert(arr4.length);

arr3.push(2);
arr3.push(2);

let key, key2;
key = 0;
key2 = 1;
alert(arr2[key] + arr2[key2]);

let arr11 = ['a', 'b', 'c', 'd', 'e'];
delete arr11[0];
delete arr11[2];
alert(arr11.length);

let arr = [1, 2, 3, 4, 5];
alert(arr[arr.length - 1]);

arr = [1, 2, 3, 4, 5];
alert(arr[1] + arr[2] + arr[3] + arr[4] + arr[0]);

arr = [1, 2, 3, 4, 5];
alert(arr.length);

arr = [1, 2, 3, 4, 5];
alert(arr.length);


//Объекты------------------------------------------------------------------

let week = {
    1: 'Monday',
    2: 'Tuesday',
    3: 'Wednesday',
    4: 'Thursday',
    5: 'Friday',
    6: 'Saturday',
    7: 'Sunday'
};

alert("1: " + week[1]);
alert("2: " + week[2]);
alert("3: " + week[3]);
alert("4: " + week[4]);
alert("5: " + week[5]);
alert("6: " + week[6]);
alert("7: " + week[7]);

let months = {
    1: 'January',
    2: 'February',
    3: 'March',
    4: 'April',
    5: 'May',
    6: 'June',
    7: 'July',
    8: 'August',
    9: 'September',
    10: 'October',
    11: 'November',
    12: 'December'
};

let allMonths = "";
for (let key in months) {
    allMonths += key + ": " + months[key] + "\n";
}
alert("Months:\n" + allMonths);
let user = {
    1: 'mitryushin',
    2: 'petr',
    3: 'b'
};
let alluser = '';
for (key in user) {
    alluser += key + ':' + user[key] + '\n';
}
alert('info:\n' + alluser);
let date = {
    year: '2025',
    month: 'october',
    day: '15'

}
let date1 = "";
for (let i in date) {
        date1 += date[i] + "-";
}
alert('info:\n' + date1);
let obj = { x: 1, y: 2, z: 3 };
obj.y = obj.y ** 2;
alert(obj.y);
obj.z = obj.z ** 2;
alert(obj.z);
let obj1 = {};
obj1['a'] = 1;
obj1['b'] = 2;
obj1['c'] = 3;
let keys = Object.keys(obj);
alert(keys);
keys = Object.keys(obj).length;
alert(keys)


//Условия------------------------------------------------------------------


let test = 0;
if (test > 10) {
    alert('true');
}
else {
    alert('falfe');

}
if (test < 10) {
    alert('true');
}
else {
    alert('falfe');
}
if (test <= 10) {
    alert('true');
}
else {
    alert('falfe');
}
if (test >= 10) {
    alert('true');
}
else {
    alert('falfe');
}
if (test == 10) {
    alert('true');
}
else {
    alert('falfe');
}
if (test != 10) {
    alert('true');
}
else {
    alert('falfe');
}
let test1 = 10;
let test2 = 20;
if (test1 > test2) {
    alert('true');
}
else {
    alert('falfe');
}
if (test1 == test2) {
    alert('true');
}
else {
    alert('falfe');
}
let test3 = 'abc';
if (test3 == 'abc') {
    alert('true');
}
else {
    alert('falfe');
}
let test4 = '123';
let test5 = 123;
if (test4 == test5) {
    alert('true');
}
else {
    alert('falfe');
}
let num = 3;
let num1 = 2;
let num2 = 3;
if (num > 0 && num < 5) {
    alert('true');
}
else {
    alert('falfe');
} if (num >= 10 && num < 20) {
    alert('true');
}
else {
    alert('falfe');
} if (num1 <= 1 && num2 >= 3) {
    alert('true');
}
else {
    alert('falfe');
}
if (!(num > 0 && num < 5)) {
    alert('true');
}
else {
    alert('falfe');
}
test = true;
if (test === true) {
    alert('true');
}
else {
    alert('falfe');
}
if (test === false) {
    alert('true');
}
else {
    alert('falfe');
}
if (test) {
    alert('true');
}
else {
    alert('falfe');
}
test1 = true;
test2 = true;
test3 = true;
if (test1 && !(test2)) {
    alert('true');
}
else {
    alert('falfe');
}
if (test1 && test2) {
    alert('true');
}
else {
    alert('falfe');
} if (!(test1) && !(test2)) {
    alert('true');
}
else {
    alert('falfe');
} if (test1 && test2) {
    alert('true');
}
else {
    alert('falfe');
} if (test1 && test2 && test3) {
    alert('true');
}
else {
    alert('falfe');
} if (test1 || test2 && test3) {
    alert('true');
}
else {
    alert('falfe');
}
test = 10;
 if (test == 10) {
    alert('true');
}
if (test == 10) 
    alert('true');

else 
    alert('falfe');

if (test == 10)
    alert('true');
let day = 21;
if (day <= 10) {
    alert('1')
}
else if (day > 10 && day <= 20) {
    alert('2')
}
else if (day >= 21) {
    alert('3')
}
else if (day < 1 && day > 31) {
    alert('4')
}
let numValue = 33; // переименовано с num
if (numValue >= 10 && numValue <= 99) {
    let digit1 = Math.floor(numValue / 10); // исправлено деление
    let digit2 = numValue % 10;
    let sum = digit1 + digit2;
    if (sum <= 9) {
        alert(1)
    }
    else {
        alert(2)
    }
}
let lang = 'ru';
switch (lang) {
    case 'ru':
        alert('rus');
        break;
    case 'en':
        alert('eng');
        break;
}
let numResult = 1; // переименовано с num
let res = numResult >= 0 ? '1' : '2';

alert(res);
let a = 2 * (3 - 1);
let b = 6 - 2;
alert(a == b);
a = 5 * (7 - 4);
b = 1 + 2 + 7;
alert(a > b);
a = 2 ** 4;
b = 4 ** 2;
alert(a != b);
let age = prompt('skolko let'); // переименовано с ok и исправлено на prompt
if (age >= 18) {
    alert(18);
}
else {
    alert(false);
}
let min = 10;

if (min >= 0 && min <= 19) {
    alert('1 четверть');
}

if (min >= 20 && min <= 39) {
    alert('2 четверть');
}

if (min >= 40 && min <= 60) {
    alert('3 четверть');
}
let str = '12345';

if (str.length == 3) {
    alert('!');
}
let str2 = "apple"; // переименовано с str

if (str2.startsWith('a')) {
    console.log("Строка начинается на символ 'a'");
} else {
    console.log("Строка не начинается на символ 'a'");
}
let str3 = "index"; // переименовано с str

if (str3.endsWith('x')) {
    console.log("Строка заканчивается на символ 'x'");
} else {
    console.log("Строка не заканчивается на символ 'x'");
}
let str4 = "banana"; // переименовано с str

if (str4.startsWith('a') || str4.startsWith('b')) {
    console.log("Строка начинается на символ 'a' или 'b'");
} else {
    console.log("Строка не начинается ни на 'a', ни на 'b'");
}
let number = 150; 

if (number % 10 === 0) {
    console.log("Последняя цифра числа равна нулю");
} else {
    console.log("Последняя цифра числа не равна нулю");
}
let numCheck = 27; // переименовано с num

if (numCheck % 2 === 0) {
    console.log("Число четное");
} else {
    console.log("Число нечетное");
}
let numberDiv = 9; // переименовано с number

if (numberDiv % 3 === 0) {
    console.log(`Число ${numberDiv} делится на 3`);
} else {
    console.log(`Число ${numberDiv} НЕ делится на 3`);
}
let month = 5; // переименовано с month

if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Лето");
} else if (month >= 9 && month <= 11) {
    console.log("Осень");
} else {
    console.log("Зима");
}
let str5 = 'abcde'; // переименовано с str

if (str5.startsWith('a')) {
    console.log("Первый символ - буква 'a'");
} else {
    console.log("Первый символ - не буква 'a'");
}
let numberFirst = 12345; // переименовано с number

let firstDigit = numberFirst.toString()[0];

if (firstDigit === '1' || firstDigit === '2' || firstDigit === '3') {
    console.log("Первая цифра - 1, 2 или 3");
} else {
    console.log("Первая цифра - не 1, 2 или 3");
}
let numberSum = 123; // переименовано с number

let digit1Sum = Math.floor(numberSum / 100);     
let digit2Sum = Math.floor((numberSum % 100) / 10);
let digit3Sum = numberSum % 10;                    

let totalSum = digit1Sum + digit2Sum + digit3Sum; // переименовано с sum
console.log(`Сумма цифр числа ${numberSum} равна ${totalSum}`);

let numberTicket = 123321; // переименовано с number
let strTicket = numberTicket.toString(); // переименовано с str
if (strTicket.length !== 6) {
    console.log("Число должно состоять из 6 цифр");
} else {
    let firstHalf = parseInt(strTicket[0]) + parseInt(strTicket[1]) + parseInt(strTicket[2]);
    let secondHalf = parseInt(strTicket[3]) + parseInt(strTicket[4]) + parseInt(strTicket[5]);

    if (firstHalf === secondHalf) {
        console.log("true");
    } else {
        console.log("Суммы не равны");
    }
}



//Циклы------------------------------------------------------------------

(function() {
    let aarr = ['a', 'b', 'c', 'd', 'e'];
    for (let elem of aarr) {
        console.log(elem);
    }
    let obj = { x: 1, y: 2, z: 3 };
    for (let key in obj) {
        console.log(key);
    }
    for (let key in obj) {
        console.log(obj[key]);
    }
    let i = 1;
    while (i <= 100) {
        console.log(i);
        i++;
    }
    i = 100;
    while (i > 0) {
        console.log(i);
        i--;
    }
    i = 11;
    while (i <= 33) {
        console.log(i);
        i++;
    }
    let cnt = 0;
    let num = 1;
    while (num < 1000) {
        num = num * 3;
        cnt++;
    }
    console.log(num);
    console.log(cnt);
    for (i = 1; i <= 100; i++) {
        console.log(i);
    }
    for (i = 11; i <= 33; i++) {
        console.log(i);
    }
    for (i = 0; i <= 100; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
    for (i = 1; i <= 99; i++) {
        if (i % 2 != 0) {
            console.log(i);
        }
    }
    for (i = 100; i > 0; i--) {
        console.log(i);
    }
    let arr2 = ['a', 'b', 'c', 'd', 'e'];
    for (i = 0; i < arr2.length; i++) {
        console.log(arr2[i]);
    }
    for (i = 1; i < arr2.length - 1; i++) {
        console.log(arr2[i]);
    }
    for (i = arr2.length - 1; i >= 0; i--) {
        console.log(arr2[i]);
    }
    for (let i = 0; i < arr2.length; i++) {
        console.log(arr2[i]);
    }
    let arr3 = [2, 5, 9, 15, 1, 4];
    for (let elem of arr3) {
        if (elem > 3 && elem < 10) {
            console.log(elem);
        }
    }
    let obj2 = { a: 1, b: 2, c: 3, d: 4, e: 5 };
    for (let key in obj2) {
        if (obj2[key] % 2 == 0) {
            console.log(obj2[key]);
        }
    }
    let res = 0;

    for (i = 2; i <= 100; i++) {
        if (i % 2 == 0) {
            res += i;
        }
    }

    console.log(res);
    res = 0;
    for (i = 1; i <= 99; i++) {
        if (i % 2 != 0) {
            res += i;
        }
    }

    console.log(res);
    res = 0;
    for (i = 1; i <= 20; i++) {
        let res1 = i * 3;
        res += res1;
    }

    console.log(res);

    let arr4 = [2, 5, 9, 3, 1, 4];
    res = 0;
    for (let elem of arr4) {
        res += elem;
    }
    console.log(res);

    let arr5 = [2, 5, 9, 3, 1, 4];
    res = 0;
    for (let elem of arr5) {
        if (elem % 2 == 0) {
            res += elem;
        }
    }
    console.log(res);

    let arr6 = [2, 5, 9, 3, 1, 4];
    res = 0;
    for (let elem of arr6) {
        res += elem ** 2;
    }
    console.log(res);

    let arr7 = [2, 5, 9, 3, 1, 4];
    res = 1;
    for (let elem of arr7) {
        res *= elem;
    }
    console.log(res);

    let str = '';

    for (i = 1; i <= 5; i++) {
        str += '-';
    }

    console.log(str);
    str = '';

    for (i = 1; i <= 9; i++) {
        str += i;
    }

    console.log(str);
    str = '';

    for (i = 9; i >= 1; i--) {
        str += i;
    }

    console.log(str);
    str = '';

    for (let i = 1; i <= 9; i++) {
        str += '-' + i;
    }

    console.log(str);
    let arr8 = [1, 2, 3, 4, 5];

    for (let elem of arr8) {
        console.log(elem);
    }

    let arr9 = [5, 8, 2, 0, 9, 4];
    i = 0;

    while (i < arr9.length && arr9[i] !== 0) {
        console.log(arr9[i]);
        i++;
    }

    let arr10 = [10, 5, 8, -3, 7, 2];
    let sum = 0;
    i = 0;

    while (i < arr10.length && arr10[i] >= 0) {
        sum += arr10[i];
        i++;
    }

    console.log("Сумма:", sum);

    let arr11 = [1, 5, 8, 3, 2, 3, 7];
    let position = -1;
    i = 0;

    while (i < arr11.length) {
        if (arr11[i] === 3) {
            position = i;
            break;
        }
        i++;
    }

    console.log("Позиция первой тройки:", position);

    sum = 0;
    let count = 0;
    let currentNumber = 1;

    while (sum <= 100) {
        sum += currentNumber;
        count++;
        currentNumber++;
    }

    console.log("Нужно сложить чисел:", count);
    console.log("Итоговая сумма:", sum);

    i = 1;

    while (i <= 100) {
        if (i % 2 !== 0) {
            i++;
            continue;
        }
        console.log(i);
        i++;
    }

    for (i = 1; i <= 9; i++) {
        for (let j = 1; j <= 3; j++) {
            console.log(i);
        }
    }

    let result = '';

    for (i = 1; i <= 3; i++) {
        for (let j = 1; j <= 3; j++) {
            result += i + '' + j + ' ';
        }
    }

    console.log(result);

    let arr12 = [];

    for (i = 1; i <= 10; i++) {
        arr12.push(i);
    }

    console.log(arr12);

    let arr13 = [];

    for (i = 1; i <= 10; i++) {
        arr13.push('x');
    }

    console.log(arr13);

    let arr14 = [];
    let sourceArr = [1, 2, 3, 4, -1];

    for (i = 0; i < sourceArr.length; i++) {
        if (sourceArr[i] > 0) {
            arr14.push(sourceArr[i]);
        }
    }

    console.log(arr14);

    let arr15 = [];
    sourceArr = [1, 2, 3, 4, -1];
    for (i = 0; i < sourceArr.length; i++) {
        let cube = sourceArr[i] ** 2;
        arr15.push(cube);
    }

    console.log(arr15);

    let arr16 = [];
    sourceArr = [1, 2, 3, 4, -1];
    for (i = 0; i < sourceArr.length; i++) {
        let cube = sourceArr[i] - 1;
        arr16.push(cube);
    }

    console.log(arr16);

    let arr17 = [];
    sourceArr = [1, 2, 3, 4, -1];
    for (i = 0; i < sourceArr.length; i++) {
        let cube = sourceArr[i] + 10;
        arr17.push(cube);
    }

    console.log(arr17);

    let obj3 = { x: 1, y: 2, z: 3 };

    for (let key in obj3) {
        obj3[key] = obj3[key] * obj3[key];
    }

    console.log(obj3);

    let obj4 = { x: 1, y: 2, z: 3 };

    for (let key in obj4) {
        obj4[key] = obj4[key] + 1;
    }

    console.log(obj4);

    let arr18 = ['a', 'b', 'c', 'd', 'e'];
    let found = false;

    for (i = 0; i < arr18.length; i++) {
        if (arr18[i] === 'c') {
            found = true;
            break;
        }
    }

    if (found) {
        console.log('+++');
    } else {
        console.log('---');
    }

    let arr19 = [10, 20, 30, 40, 21, 32, 51];
    let sum9 = 0;

    for (let i = 0; i < arr19.length; i++) {
        let firstDigit = String(arr19[i])[0];
        if (firstDigit === '1' || firstDigit === '2') {
            sum9 += arr19[i];
        }
    }

    console.log(sum9);
})();


//Многомерность------------------------------------------------------------------


let arr80 = [
  ['a', 'b', 'c'],
  ['d', 'e', 'f'],
  ['g', 'h', 'i'],
  ['j', 'k', 'l']
];
console.log(arr80[3][2]); 
console.log(arr80[1][1]); 
console.log(arr80[2][0]); 
console.log(arr80[0][0]); 

// Сумма элементов двумерного массива (через индексы)
let arr81 = [[1, 2], [3, 4], [5, 6]];
let sum81 = 0;
for (let i = 0; i < arr81.length; i++) {
  for (let j = 0; j < arr81[i].length; j++) {
    sum81 += arr81[i][j];
  }
}
console.log(sum81);

// Трёхмерный массив: сумма всех элементов
let arr82 = [
  [
    [1, 2],
    [3, 4],
  ],
  [
    [5, 6],
    [7, 8],
  ],
];

let sum82 = 0;
for (let i = 0; i < arr82.length; i++) {            
  for (let j = 0; j < arr82[i].length; j++) {      
    for (let k = 0; k < arr82[i][j].length; k++) {  
      sum82 += arr82[i][j][k];
    }
  }
}
console.log(sum82);

// Перебор через for-of
let arr83 = [[1, 2, 3], [4, 5], [6]];
let sum83 = 0;
for (let subArr of arr83) {
  for (let elem of subArr) {
    sum83 += elem;
  }
}
console.log(sum83);

let arr84 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
let sum84 = 0;
for (let matrix of arr84) {
  for (let row of matrix) {
    for (let num of row) {
      sum84 += num;
    }
  }
}
console.log(sum84);

// Заполнение двумерного массива
let arr85 = [];
for (let i = 0; i < 3; i++) {
  arr85[i] = [];
  for (let j = 1; j <= 5; j++) {
    arr85[i].push(j);
  }
}
console.log(arr85);

let arr86 = [];
for (let i = 0; i < 3; i++) {
  arr86[i] = [];
  for (let j = 0; j < 4; j++) {
    arr86[i].push('x');
  }
}
console.log(arr86);

// Заполнение трёхмерного массива
let arr87 = [];
for (let i = 0; i < 3; i++) {
  arr87[i] = [];
  for (let j = 0; j < 2; j++) {
    arr87[i][j] = [];
    for (let k = 1; k <= 5; k++) {
      arr87[i][j].push(k);
    }
  }
}
console.log(arr87);

// Исправление ошибок при заполнении (создание подмассивов)
let arr88 = [];
for (let i = 0; i < 3; i++) {
  arr88[i] = [];
  for (let j = 1; j <= 5; j++) {
    arr88[i].push(j);
  }
}
console.log(arr88);

let arr89 = [];
for (let i = 0; i < 3; i++) {
  arr89[i] = [];
  for (let j = 1; j <= 5; j++) {
    arr89[i].push(j);
  }
}
console.log(arr89);

let arr90 = [];
for (let i = 0; i < 3; i++) {
  arr90[i] = []; 
  for (let j = 1; j <= 5; j++) {
    arr90[i].push(j);
  }
}
console.log(arr90);

let arr91 = [];
for (let i = 0; i < 3; i++) {
  arr91[i] = []; 
  for (let j = 1; j <= 5; j++) {
    arr91[i].push(j);
  }
}
console.log(arr91);

let arr92 = [];
for (let i = 0; i < 3; i++) {
  arr92[i] = []; 
  for (let j = 1; j <= 5; j++) {
    arr92[i].push(j);
  }
}
console.log(arr92);

let arr93 = [];
for (let i = 0; i < 3; i++) {
  arr93[i] = [];
  for (let j = 1; j <= 5; j++) {
    arr93[i].push(j); 
  }
}
console.log(arr93);

// Заполнение по порядку
let arr94 = [];
let k94 = 1;
for (let i = 0; i < 4; i++) {
  arr94[i] = [];
  for (let j = 0; j < 2; j++) {
    arr94[i].push(k94++);
  }
}
console.log(arr94);

let arr95 = [];
let k95 = 2;
for (let i = 0; i < 4; i++) {
  arr95[i] = [];
  for (let j = 0; j < 3; j++) {
    arr95[i].push(k95);
    k95 += 2;
  }
}
console.log(arr95);

let arr96 = [];
let k96 = 1;
for (let i = 0; i < 2; i++) {
  arr96[i] = [];
  for (let j = 0; j < 2; j++) {
    arr96[i][j] = [];
    for (let m = 0; m < 2; m++) {
      arr96[i][j].push(k96++);
    }
  }
}
console.log(arr96);

// Исправление ошибок при заполнении по порядку
let arr97 = [];
let k97 = 1;
for (let i = 0; i < 3; i++) {
  arr97[i] = [];
  for (let j = 0; j < 3; j++) {
    arr97[i][j] = k97;
    k97++;
  }
}
console.log(arr97);

let arr98 = [];
let k98 = 1;
for (let i = 0; i < 3; i++) {
  arr98[i] = [];
  for (let j = 0; j < 3; j++) {
    arr98[i][j] = k98;
    k98++;
  }
}
console.log(arr98);

let arr99 = [];
let k99 = 1;
for (let i = 0; i < 3; i++) {
  arr99[i] = [];
  for (let j = 0; j < 3; j++) {
    arr99[i][j] = k99;
    k99++;
  }
}
console.log(arr99);

let arr100 = [];
let k100 = 1;
for (let i = 0; i < 3; i++) {
  arr100[i] = [];
  for (let j = 0; j < 3; j++) {
    arr100[i][j] = k100;
    k100++;
  }
}
console.log(arr100);

let arr101 = [];
let k101 = 1;
for (let i = 0; i < 3; i++) {
  arr101[i] = [];
  for (let j = 0; j < 3; j++) {
    arr101[i][j] = k101;
    k101++;
  }
}
console.log(arr101);

let arr102 = [];
for (let i = 0, k102 = 1; i < 3; i++) {
  arr102[i] = [];
  for (let j = 0; j < 3; j++) {
    arr102[i][j] = k102;
    k102++;
  }
}
console.log(arr102);

let arr103 = [];
for (let i = 0, k103 = 1; i < 3; i++) {
  arr103[i] = [];
  for (let j = 0; j < 3; j++) {
    arr103[i][j] = k103;
    k103++;
  }
}
console.log(arr103);

let arr104 = [];
for (let i = 0, k104 = 1; i < 3; i++) {
  arr104[i] = [];
  for (let j = 0; j < 3; j++) {
    arr104[i][j] = k104;
    k104++;
  }
}
console.log(arr104);

let arr105 = [];
for (let i = 0, k105 = 1; i < 3; i++) {
  arr105[i] = [];
  for (let j = 0; j < 3; j++) {
    arr105[i][j] = k105++;
  }
}
console.log(arr105);

let arr106 = [];
let k106 = 1;
for (let i = 0; i < 3; i++) {
  arr106[i] = [];
  for (let j = 0; j < 3; j++) {
    arr106[i][j] = k106;
    k106++;
  }
}
console.log(arr106);


//Стандартные методы------------------------------------------------------------------

// Math
console.log(Math.pow(2, 10));
console.log(Math.sqrt(245));

let arr109 = [4, 2, 5, 19, 13, 0, 10];
let sumCubes = 0;
for (let i = 0; i < arr109.length; i++) {
  sumCubes += Math.pow(arr109[i], 3);
}
console.log(Math.sqrt(sumCubes));

let root110 = Math.sqrt(379);
console.log(Math.round(root110));        
console.log(root110.toFixed(1));         
console.log(root110.toFixed(2));         

let root111 = Math.sqrt(587);
let result111 = {
  floor: Math.floor(root111),
  ceil: Math.ceil(root111)
};
console.log(result111);

let numbers = [4, -2, 5, 19, -130, 0, 10];
let min112 = Math.min(...numbers);
let max112 = Math.max(...numbers);
console.log('Минимальное:', min112);
console.log('Максимальное:', max112);

let randomInt = Math.floor(Math.random() * 100) + 1;
console.log(randomInt);

let arr114 = [];
for (let i = 0; i < 10; i++) {
  arr114.push(Math.floor(Math.random() * 100) + 1);
}
console.log(arr114);

console.log(Math.abs(7 - (-3)));

// String
console.log('js'.toUpperCase());
console.log('JS'.toLowerCase());



//Пользовательские функции------------------------------------------------------------------

function printName() {
    console.log('Егорджан');
}

printName();

function calculateSum() {
    let total = 0;
    for (let i = 1; i <= 100; i++) {
        total += i;
    }
    console.log(total);
}

calculateSum();

function calculateCube(number) {
    console.log(number ** 3);
}

calculateCube(3);

function checkNumberSign(value) {
    if (value > 0) {
        console.log('+++');
    } else if (value < 0) {
        console.log('---');
    }
}

checkNumberSign(5);
checkNumberSign(-3);

function calculateSumThree(a, b, c) {
    console.log(a + b + c);
}

calculateSumThree(1, 2, 3);

function calculateSumFromVariables(x, y, z) {
    console.log(x + y + z);
}

let variable1 = 1;
let variable2 = 2;
let variable3 = 3;

calculateSumFromVariables(variable1, variable2, variable3);

function calculateSquare(input = 5) {
    console.log(input * input);
}

calculateSquare(2);
calculateSquare(3);
calculateSquare();

function calculateSumWithDefaults(first = 0, second = 0) {
    console.log(first + second);
}

calculateSumWithDefaults(2, 3);
calculateSumWithDefaults(3);
calculateSumWithDefaults();

function calculateCubeReturn(value) {
    return value ** 3;
}

let cubeResult = calculateCubeReturn(3);
console.log(cubeResult);

function calculateSquareRoot(number) {
    return Math.sqrt(number);
}

let sqrtSum = calculateSquareRoot(3) + calculateSquareRoot(4);
console.log(sqrtSum);

function roundNumber(value) {
    return value.toFixed(3);
}

let roundedResult = roundNumber(calculateSquareRoot(2));
console.log(roundedResult);

function sumArray(numbers) {
    let total = 0;
    for (let number of numbers) {
        total += number;
    }
    return total;
}

let totalResult = sumArray([calculateSquareRoot(2), calculateSquareRoot(3), calculateSquareRoot(4)]);
console.log(totalResult);

let finalResult = roundNumber(sumArray([calculateSquareRoot(2), calculateSquareRoot(3), calculateSquareRoot(4)]));
console.log(finalResult);

function sumUpTo(limit) {
    let result = 0;
    for (let i = 1; i <= limit; i++) {
        result += i;
    }
    return result;
}

console.log(sumUpTo(5));

function countDivisionsUntil(number) {
    let counter = 0;
    while (number >= 10) {
        number /= 2;
        counter++;
    }
    return counter;
}

console.log(countDivisionsUntil(100));
console.log(countDivisionsUntil(8));
console.log(countDivisionsUntil(20));

function calculateResult(first, second) {
    if (first > 0 && second > 0) {
        return first * second;
    } else {
        return first - second;
    }
}

console.log(calculateResult(3, 4));

function checkAllEven(numbers) {
    for (let number of numbers) {
        if (number % 2 !== 0) {
            return false;
        }
    }
    return true;
}

console.log(checkAllEven([2, 4, 6]));
console.log(checkAllEven([2, 3, 4]));

function checkAllDigitsOdd(number) {
    let stringValue = String(Math.abs(number));
    for (let character of stringValue) {
        let digit = Number(character);
        if (digit % 2 === 0) {
            return false;
        }
    }
    return true;
}

console.log(checkAllDigitsOdd(135));
console.log(checkAllDigitsOdd(134));

function checkAdjacentDuplicates(numbers) {
    for (let i = 0; i < numbers.length - 1; i++) {
        if (numbers[i] === numbers[i + 1]) {
            return true;
        }
    }
    return false;
}

console.log(checkAdjacentDuplicates([1, 2, 2, 3]));
console.log(checkAdjacentDuplicates([1, 2, 3, 4]));

function areEqual(a, b) {
    return a == b;
}

function areNotEqual(a, b) {
    return a != b;
}

function isSumGreaterOrEqual(a, b) {
    return a + b >= 10;
}

function isNonNegative(number) {
    return number >= 0;
}

function calculateAverage(numbers) {
    let total = 0;
    for (let number of numbers) {
        total += number;
    }
    return total / numbers.length;
}

function calculateArraySum(elements) {
    let result = 0;
    for (let element of elements) {
        result += element;
    }
    return result;
}

function calculateRatio(firstArray, secondArray) {
    let firstSum = calculateArraySum(firstArray);
    let secondSum = calculateArraySum(secondArray);
    return firstSum / secondSum;
}

function calculateProduct(elements) {
    let product = 1;
    for (let element of elements) {
        product *= element;
    }
    return product;
}

function getFirstNumber() {
    return 3;
}

function getSecondNumber() {
    return 5;
}

console.log(getFirstNumber() + getSecondNumber());

function sumElements(items) {
    let total = 0;
    for (let item of items) {
        total += item;
    }
    return total;
}

console.log(sumElements([1, 2, 3, 4, 5]));

let numbersArray = [1, 2, 3, 4, 5];

function processArray(items) {
    let total = 0;
    for (let item of items) {
        total += item;
    }
    console.log(total);
}

processArray(numbersArray);

console.log(getFirstNumber() + getSecondNumber());

let arraySum = sumElements([1, 2, 3, 4, 5]);
console.log(arraySum);

function sumArrayElements(items) {
    let total = 0;
    for (let item of items) {
        total += item;
    }
    return total;
}

function formatNumber(number) {
    if (number <= 9) {
        return '0' + number;
    } else {
        return String(number);
    }
}

let sampleArray = [1, 2, 3, 4, 5];
let arrayTotal = sumArrayElements(sampleArray);
console.log(arrayTotal);

function sumArrayItems(items) {
    let result = 0;
    for (let item of items) {
        result += item;
    }
    return result;
}

let testNumber = 12345;
let digitSumResult = getDigitsSum(testNumber);
console.log(digitSumResult);

function getDigitsSum(number) {
    let stringNumber = String(number);
    let sum = 0;
    for (let character of stringNumber) {
        sum += Number(character);
    }
    return sum;
}

console.log(checkPrime(13));

function checkPrime(number) {
    if (number <= 1) return false;
    if (number === 2) return true;
    if (number % 2 === 0) return false;

    for (let i = 3; i < number; i += 2) {
        if (number % i === 0) {
            return false;
        }
    }
    return true;
}

function findDivisors(number) {
    let divisorsList = [];
    for (let i = 1; i <= number; i++) {
        if (number % i === 0) {
            divisorsList.push(i);
        }
    }
    return divisorsList;
}

console.log(findDivisors(12));

function findCommonDivisors(first, second) {
    let firstDivisors = findDivisors(first);
    let secondDivisors = new Set(findDivisors(second));
    return firstDivisors.filter(divisor => secondDivisors.has(divisor));
}

console.log(findCommonDivisors(12, 18));

function calculateDigitsSum(number) {
    return String(Math.abs(number))
        .split('')
        .reduce((total, digit) => total + Number(digit), 0);
}

console.log(calculateDigitsSum(123));

function getTodayName() {
    const dayNames = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    return dayNames[new Date().getDay()];
}

console.log(getTodayName());

function getDateDayName(date) {
    const dayNames = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    return dayNames[date.getDay()];
}

console.log(getDateDayName(new Date('2025-11-12')));

function convertSecondsToDays(seconds) {
    return Math.floor(seconds / (60 * 60 * 24));
}

console.log(convertSecondsToDays(90000));

function checkLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log(checkLeapYear(2024));
console.log(checkLeapYear(2025));

function isPrimeNumber(number) {
    if (number <= 1) return false;
    if (number === 2) return true;
    if (number % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(number); i += 2) {
        if (number % i === 0) return false;
    }
    return true;
}

console.log(isPrimeNumber(13));
console.log(isPrimeNumber(15));



//Переменные функций------------------------------------------------------------------

function func() {
    return '!';
}
console.log(func());
console.log(func);

function func() {
    return "Это строка из функции!";
}
console.log("jgf");
function funcс() {
    return "Это строка из функции!";
}

function func() {
    return "Это строка из функции!";
}

console.log(func());

function func() {
    return "Это строка из функции!";
}

console.log(func);
function func() {
    return "Это строка из функции!";
}

console.log("Результат функции:", func()); 
console.log("Исходный код функции:", func);

func = 123;
console.log("Новое значение переменной func:", func);

function func1() {
    return 3;
}

function func1() {
    return 3;
}

let func2 = func1;

function func1() {
    return 3;
}

let func3 = func1;
console.log(func1() + func2()); 


let funcc2 = function() {
    return 2;
};


let ffunc2 = function() {
    return 2;
};

let sum = func1() + func2();
console.log(sum);

function func() {
    console.log('!');
}


//Типы функций------------------------------------------------------------------

function func1() {
    return 3;
}

function func1() {
    return 3;
}

let func2 = func1;

function func1() {
    return 3;
}

let func3 = func1;
console.log(func1() + func2()); 


let funcc2 = function() {
    return 2;
};


let ffunc2 = function() {
    return 2;
};

let sum = func1() + func2();
console.log(sum);

function func() {
    console.log('!');
}


//Вложенные функции------------------------------------------------------------------

function test1(func1, func2, func3) {
    return func1() + func2() + func3();
}

console.log('=== ЗАДАНИЕ 1 ===');
let result1 = test1(
    function() { return 1; },
    function() { return 2; },
    function() { return 3; }
);
console.log('Результат задания 1:', result1);

console.log('=== ЗАДАНИЕ 2 ===');
function funcA() { return 1; }
function funcB() { return 2; }
function funcC() { return 3; }

let result2 = test1(funcA, funcB, funcC);
console.log('Результат задания 2 (Function Declaration):', result2);

console.log('=== ЗАДАНИЕ 3 ===');
let funcAexp = function() { return 1; };
let funcBexp = function() { return 2; };
let funcCexp = function() { return 3; };

let result3 = test1(funcAexp, funcBexp, funcCexp);
console.log('Результат задания 3 (Function Expression):', result3);

console.log('=== ИТОГ ===');
console.log('Все задания выполнены успешно! Все результаты равны 6.');

// Параметры передаваемых функций
function test2(func) {
    console.log(func(3));
}

test2(function(num) {
    return num * num * num;
});

function funcD(num) {
    return num * num * num;
}

test2(funcD);

let funcE = function(num) {
    return num * num * num;
};

test2(funcE);

function test3(func) {
    console.log(func(2, 3));
}

test3(function(a, b) {
    return a + b;
});

// Передача числа параметром
function test4(num, func1, func2) {
    return func1(num) + func2(num);
}

let result4 = test4(3, 
    function(num) { return num * num; },
    function(num) { return num * num * num; }
);
console.log(result4);

// Применение передачи функции параметром
function test5(arr, func) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = func(arr[i]);
    }
    return arr;
}

let result5 = test5([1, 2, 3, 4, 5], function(num) {
    return num * num * num;
});
console.log(result5);

// Вложенные функции
function funcF(num1, num2) {
    function square(num) { return num * num; }
    function cube(num) { return num * num * num; }
    return square(num1) + cube(num2);
}
console.log(funcF(2, 3));

// Функция, возвращающая функцию
function funcG() { return function() { return 1; }; }
function funcH() { return function() { return 2; }; }
let sumResult = funcG()() + funcH()();
console.log(sumResult);

// Любой уровень вложенности
function funcI() {
    return function() {
        return function() {
            return function() {
                return function() {
                    return '!';
                };
            };
        };
    };
}
console.log(funcI()()()()());

// Параметры возвращаемой функции
function funcJ(num1) {
    return function(num2) {
        return function(num3) {
            return num1 + num2 + num3;
        };
    };
}
console.log(funcJ(2)(3)(4));

function funcK(num1) {
    let numbersArray = [num1];
    return function(num2) {
        numbersArray.push(num2);
        return function(num3) {
            numbersArray.push(num3);
            return function(num4) {
                numbersArray.push(num4);
                return function() { return numbersArray; };
            };
        };
    };
}
console.log(funcK(2)(3)(4)(5)());

// Реализация функции each
function each(arr, func) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        result.push(func(arr[i]));
    }
    return result;
}

function cubeFunc(num) { return num ** 3; }
let result6 = each([1, 2, 3, 4, 5], cubeFunc);
console.log(result6);

// Реализация функции filter
function filter(arr, func) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (func(arr[i])) {
            result.push(arr[i]);
        }
    }
    return result;
}

let result7 = filter([1, 2, 3, 4, 5], elem => elem > 0);
console.log(result7);



//Замыкания------------------------------------------------------------------

function createCounter1() {
    let count = 1;
    return function() {
        console.log(count);
        count++;
    };
}

let counter1 = createCounter1();
counter1();
counter1();
counter1();

function createCounter2() {
    let count = 10;
    return function() {
        console.log(count);
        count--;
    };
}

let counter2 = createCounter2();
counter2();
counter2();
counter2();

function createCounter3() {
    let count = 10;
    return function() {
        if (count > 0) {
            console.log(count);
            count--;
        } else {
            console.log('Отсчет окончен');
        }
    };
}

let counter3 = createCounter3();
for (let i = 0; i < 12; i++) {
    counter3();
}

//IIFE------------------------------------------------------------------

let functionResult = (function() {
    return '!';
});

console.log(functionResult());

(function() {
    return function() {
        return function() {
            console.log('!');
        };
    };
})()()();

(function(firstValue) {
    return function(secondValue) {
        console.log(firstValue + secondValue);
    };
})(1)(2);

(function(initialNum) {
    return function(middleNum) {
        return function(finalNum) {
            console.log(initialNum + middleNum + finalNum);
        };
    };
})(1)(2)(3);

console.log("Счетчик первый");

let counterFunction = (function() {
    let counterValue = 1;
    
    return function() {
        console.log(counterValue);
        counterValue++;
    };
})();

counterFunction();
counterFunction();
counterFunction();
counterFunction(); 
counterFunction(); 

console.log("Счетчик второй");

let cyclicCounterFunction = (function() {
    let currentCounter = 1;
    
    return function() {
        console.log(currentCounter);
        
        if (currentCounter === 5) {
            currentCounter = 1;
        } else {
            currentCounter++;
        }
    };
})();

cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();
cyclicCounterFunction();


//Рекурсия------------------------------------------------------------------

function func(arr) {
    if (arr.length === 0) {
        return;
    }
    console.log(arr.shift());
    func(arr);
}
let arr1 = [1, 2, 3, 4, 5];
func([...arr1]); // передаем копию массива

function getSumOfSquares(arr) {
    let first = arr.shift();
    let square = first * first;

    if (arr.length !== 0) {
        square += getSumOfSquares(arr);
    }

    return square;
}
let arr2 = [1, 2, 3, 4, 5];
console.log(getSumOfSquares([...arr2])); //55 (1 + 4 + 9 + 16 + 25)

function printPrimitives(obj) {
    for (let key in obj) {
        let value = obj[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            printPrimitives(value);
        } else {
            console.log(value);
        }
    }
}
let obj1 = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
printPrimitives(obj1);

function flatten(arr) {
    let result = [];
    for (let elem of arr) {
        if (Array.isArray(elem)) {
            result = result.concat(flatten(elem));
        } else {
            result.push(elem);
        }
    }
    return result;
}
let arr3 = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
console.log(flatten(arr3)); // [1, 2, 7, 8, 3, 4, 5, 6, 7]

function sumPrimitives(obj) {
    let sum = 0;
    for (let key in obj) {
        let value = obj[key];
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            sum += sumPrimitives(value);
        } else if (typeof value === 'number') {
            sum += value;
        }
    }
    return sum;
}
let obj2 = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
console.log(sumPrimitives(obj2)); // 45

function flattenToString(arr) {
    let result = '';
    for (let elem of arr) {
        if (Array.isArray(elem)) {
            result += flattenToString(elem);
        } else {
            result += elem;
        }
    }
    return result;
}
let arr4 = ['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]];
console.log(flattenToString(arr4)); // 'abcdefgjk'

function squareNumbers(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            result.push(squareNumbers(arr[i]));
        } else if (typeof arr[i] === 'number') {
            result.push(arr[i] * arr[i]);
        }
    }
    return result;
}
let arr5 = [1, [2, 7, 8], [3, 4], [5, [6, 7]]];
console.log(squareNumbers(arr5)); // [1, [4, 49, 64], [9, 16], [25, [36, 49]]]



//Перебирающие методы------------------------------------------------------------------

let numbersArray = [4, 9, 16, 25, 36];

let squaredRoots = numbersArray.map(function(number) {
    return Math.sqrt(number);
});

console.log(squaredRoots); // [2, 3, 4, 5, 6]

let wordsCollection = ["hello", "world", "javascript"];

let excitedWords = wordsCollection.map(function(word) {
    return word + '!';
});

console.log(excitedWords); // ["hello!", "world!", "javascript!"]

let stringList = ["abc", "def", "ghi"];

let reversedStrings = stringList.map(function(text) {
    return text.split('').reverse().join('');
});

console.log(reversedStrings); // ["cba", "fed", "ihg"]

let digitsStrings = ['123', '456', '789'];

let numbersMatrix = digitsStrings.map(function(numString) {
    return numString.split('').map(function(char) {
        return parseInt(char);
    });
});

console.log(numbersMatrix);


let valuesArrray = [10, 20, 30, 40, 50];

let multipliedByIndex = valuesArrray.map(function(value, position) {
    return value * position;
});

console.log(multipliedByIndex); // [0, 20, 60, 120, 200]

let numbersCollection = [1, 2, 3, 4, 5];
let squaresSum = 0;

numbersCollection.forEach(function(number) {
    squaresSum += number * number;
});

console.log(squaresSum); // 55

console.log('пупупу');
let numbersSet = [-2, 5, 1, -5, -1, 1, 3, 4, -1];

let positiveNumbers = numbersSet.filter(function(number) {
    return number > 0;
});

console.log(positiveNumbers); // [5, 1, 1, 3, 4]

let valuesArray = [-2, 5, 1, -5, -1, 1, 3, 4, -1];

let negativeValues = valuesArray.filter(function(value) {
    return value < 0;
});

console.log(negativeValues); // [-2, -5, -1, -1]

let dataCollection = [0, 5, 10, 15, -5, 3, 7, 12, 8];

let numbersInRange = dataCollection.filter(function(element) {
    return element > 0 && element < 10;
});

console.log(numbersInRange); // [5, 3, 7, 8]

let numberList = [10, 5, 8, 3, 12, 7];

let filteredNumbers = numberList.filter(function(number, index) {
    return number * index < 30;
});

console.log(filteredNumbers);

let numberssCollection = [1, 2, 3, 4, 5];

let allPositive = numberssCollection.every(function(number) {
    return number > 0;
});

console.log(allPositive); // true


let valuesArrayy = [1, 2, 3, 4, 5];

let productCheck = valuesArrayy.every(function(value, index) {
    return value * index < 30;
});

console.log(productCheck);


let nuumbersArray = [-3, -2, -1, 0, 4, -5];

let hasPositive = nuumbersArray.some(function(number) {
    return number > 0;
});

console.log(hasPositive);

let dataaCollection = [1, 2, 3, 4, 5, 10];

let hasLargeProduct = dataaCollection.some(function(element, index) {
    return element * index > 30;
});

console.log(hasLargeProduct); // true


//Оператор spread------------------------------------------------------------------

function func(num1, num2, num3, num4, num5) {
  return num1 + num2 + num3 + num4 + num5;
}
let arr = [1, 2, 3, 4, 5];
let result = func(...arr);
console.log(result); // 15
let arr1 = [1, 2, 3, 4, 5];
let min = Math.min(...arr1);
console.log(min);


//Оператор rest------------------------------------------------------------------


function average(...nums) {
    if (nums.length === 0) {
        return 0; // или можно вернуть null, undefined — по усмотрению
    }
    let sum = 0;
    for (let num of nums) {
        sum += num;
    }
    return sum / nums.length;
}
console.log(average(1, 2, 3));       // 2
console.log(average(1, 2, 3, 4));    // 2.5
console.log(average(1, 2, 3, 4, 5)); // 3

//Деструктуризация------------------------------------------------------------------

let arr = ['John', 'Smit', 'development', 'programmer', 2000];
let [name, surname, department, position, salary] = arr;

function func() {
	return ['John', 'Smit', 'development', 'programmer', 2000];
}

let arr1 = func();
let [name1, surname1, department1, position1, salary1] = arr1;

let arr2 = ['John', 'Smit', 'development', 'programmer', 2000];
let [,, department2, position2,] = arr2;

let arr3 = ['John', 'Smit', 'development', 'programmer', 2000];
let [name3, surname3,...info] = arr3;

let arr4 = ['John', 'Smit', 'development', 'programmer'];
let [name4, surname4, department4, position4 = 'trainee'] = arr4;

function func5() {
	return (new Date).getDate();
}
let arr5 = [2023, 10, 15];
let [year = func5(), month = func5(), day = func5()] = arr5;

let options = {
	color: 'red',
	width:  400,
	height: 500,
};
let {color: c, width: w, height: h} = options;

let options1 = {
	width:  400,
	height: 500,
};
let {color: c1 = 'red', width: w1, height: h1} = options1;

function func6([name1, surname1, department1, position1, salary1]) {
	console.log(name1, surname1, department1, position1, salary1);
}
func6(['John', 'Smit', 'development', 'programmer', 2000]);

function func7([name1, surname1,...info]) {
	console.log(name1, surname1, info);
}
func7(['John', 'Smit', 'development', 'programmer', 2000]);

function func8([name1, surname1, department1, position1 = 'junior']) {
	console.log(name1, surname1, department1, position1);
}
func8(['John', 'Smit', 'development']);

function func9(department1, [name1, surname1], [year, month, date]) {
	console.log(department1, name1, surname1, year, month, date);
}
func9('development', ['John', 'Smit'], [2018, 12, 31]);

function func10({color, width, height}) {
	console.log(color, width, height);
}
func10({color: 'red', width: 400, height: 500});

function func11({color = 'red', width, height}) {
	console.log(color, width, height);
}
func11({width: 400, height: 500});

//Время------------------------------------------------------------------

let date = new Date(1);
console.log(date.getFullYear()); 
console.log(date.getMonth());    
console.log(date.getDate()); 

function addZero(num) {
    if (num >= 0 && num <= 9) {
        return '0' + num;
    } else {
        return num;
    }
}
console.log(
    addZero(date.getHours())+':'+
    addZero(date.getMinutes()) + ':'+
    addZero(date.getSeconds())+ ' ' +
    addZero(date.getFullYear()) + '-' + 
    addZero(date.getMonth() + 1) + '-' +
    addZero(date.getDate())
);

let str = '2025-12-31';
let res = str.split('-').reverse().join('.');
console.log(res);

let date1 = new Date();
console.log(date1.getDay());
if(date1.getDay() >= 1 && date1.getDay() <= 5){
    console.log('рабочий день');
}

let currentDay = date1.getDay();
let daysUntilSunday;
if (currentDay === 0) {
    daysUntilSunday = 0;
} else {
    daysUntilSunday = 7 - currentDay;
}
console.log(`Дней до ближайшего воскресенья: ${daysUntilSunday}`);

let monthValue = date.getMonth();
let months = [
    'янв', 'фев', 'мар', 'апр', 'май', 'июн',
    'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
];
console.log(months[monthValue]);

let date2 = new Date(2025, 9, 26);
let dayOfWeek = date2.getDay(); // переименовано
let daysArr = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
console.log(daysArr[dayOfWeek]);

let date3 = new Date(2015, 1, 1);
console.log(date3.getTime());

let date5 = new Date(1988, 2, 1);   
let date6 = new Date(2000, 0, 10);  
let diffMs = date6.getTime() - date5.getTime();
let diffDays = diffMs / (1000 * 60 * 60 * 24);
console.log(`Количество дней между датами: ${Math.floor(diffDays)}`);

let birthDate = new Date(2006, 8, 26); 
let now = new Date();                   
let diffMs2 = now.getTime() - birthDate.getTime();
let diffMonths = diffMs2 / (1000 * 60 * 60 * 24 * 30.44);
console.log(`Количество месяцев с рождения: ${Math.floor(diffMonths)}`);

const date7 = new Date(2000, 8, 1); 
const date8 = new Date(2010, 1, 15); 
const diffMilliseconds = date8 - date7;
console.log(`Разница в миллисекундах: ${diffMilliseconds}`);

const diffDays1 = Math.floor(diffMilliseconds / (1000 * 60 * 60 * 24));
console.log(`Разница в днях: ${diffDays1}`);

const yearsDiff = date8.getFullYear() - date7.getFullYear();
const monthsDiff = date8.getMonth() - date7.getMonth();
const totalMonthsDiff = yearsDiff * 12 + monthsDiff;
console.log(`Разница в месяцах: ${totalMonthsDiff}`);

const diffYears = date8.getFullYear() - date7.getFullYear();
console.log(`Разница в годах: ${diffYears}`);

function getLastDayOfMonth(month, year) {
    const date = new Date(year, month + 1, 0);
    return date.getDate();
}
console.log(getLastDayOfMonth(2, 2020));
console.log(getLastDayOfMonth(1, 2020));
console.log(getLastDayOfMonth(1, 2021)); 
console.log(getLastDayOfMonth(3, 2023)); 

function getLastDayWeekday(month, year) {
    const date = new Date(year, month + 1, 0);
    const daysOfWeek = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
    return daysOfWeek[date.getDay()];
}
const lastDayWeekday = getLastDayWeekday(5, 2025);
console.log(`Последний день июня 2025 года: ${lastDayWeekday}`);

let date10 = new Date(2020, 2, 0); 
function vis(date) {
    if(date.getDate() == 29) {
        console.log('високосный');
    } else {
        console.log('не високосный');
    }
}
vis(date10);

let date11 = new Date(2025, 0, 32);
function cor1(dateObj){
    let year = dateObj.getFullYear();
    let month = dateObj.getMonth();
    let dayValue = dateObj.getDate(); // переименовано
    let checkDate = new Date(year, month, dayValue);
    if (checkDate.getFullYear() == year && checkDate.getMonth() == month && checkDate.getDate() == dayValue) {
        console.log('корректна');
    } else {
        console.log('некорректна');
    }
}
cor1(date11);

let date12 = new Date(date.getFullYear(), 11, 31);
console.log(date12.getDay());

let date13 = new Date(date.getFullYear(), date.getMonth() - 1, date.getDate());
console.log(date13.getDay());

let date14 = new Date(date.getFullYear()-1,11,31);
let date15 = new Date(date.getFullYear() + 1, date.getMonth(), date.getDate());
let date16 = new Date(date.getFullYear() - 1, date.getMonth(), date.getDate());
console.log(date14.getDay());
console.log(date15.getDay());
console.log(date16.getDay());

let date17 = new Date(date.getFullYear(),0, 1 );
let date18 = new Date(date.getFullYear(),9, 10 );
let date19 = new Date(date.getFullYear(),date.getMonth(),20 );
let date20 = new Date(date.getFullYear(),date.getMonth() + 1,10 );
let res1 = (date18 - date17) / (1000 * 60 * 60 * 24);
let res2 = (date19 - date20) / (1000 * 60 * 60 * 24);
console.log(res1);
console.log(res2);

let date21 = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
let date22 = new Date(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours());
let res3 = (date22 - date21) / (1000 * 60 * 60);
console.log(res3);

let count = 0;
const currentYear = new Date().getFullYear();

for (let year = 2000; year <= currentYear; year++) {
    const januaryFirst = new Date(year, 0, 1); // 0 - январь
    const dayOfWeek = januaryFirst.getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) {
        count++;
    }
}
console.log(`С 2000 по ${currentYear} год 1 января попадало на выходные ${count} раз`);

//Введение в DOM------------------------------------------------------------------

// 1. Получение элементов по ID
let elem1 = document.querySelector('#base_elem1');
let elem2 = document.querySelector('#base_elem2');
let elem3 = document.querySelector('#base_elem3');
console.log('Элементы по ID:', elem1, elem2, elem3);

// 2. Получение элемента внутри div#block
elem1 = document.querySelector('#block p');
console.log('Первый параграф внутри #block:', elem1);

// 3. Получение элемента внутри div.block
elem1 = document.querySelector('.block p');
console.log('Первый параграф внутри .block:', elem1);

// 4. Попытка получить .www p (ошибка - .www не содержит p)
elem1 = document.querySelector('.www p');
console.log('Попытка получить .www p:', elem1);

// 5. Обработчики кликов для базовых кнопок
document.querySelector('#base_button1').addEventListener('click', function(){
    console.log('Кнопка 1 нажата');
});

document.querySelector('#base_button2').addEventListener('click', function(){
    console.log('Кнопка 2 нажата');
});

document.querySelector('#base_button3').addEventListener('click', function(){
    console.log('Кнопка 3 нажата');
});

// === ЗАДАЧИ ГРУППЫ 1 ===

// 1.1 Прочитать текст абзаца
document.getElementById('task1_1_button').addEventListener('click', function() {
    const text = document.getElementById('task1_1_elem').textContent;
    console.log('Текст абзаца 1.1:', text);
    alert(`Текст абзаца: ${text}`);
});

// 1.2 Изменить текст абзаца
document.getElementById('task1_2_button').addEventListener('click', function() {
    document.getElementById('task1_2_elem').textContent = 'Новый текст абзаца!';
});

// 1.3 Вычислить сумму чисел
document.getElementById('task1_3_button').addEventListener('click', function() {
    const num1 = parseInt(document.getElementById('task1_3_num1').textContent);
    const num2 = parseInt(document.getElementById('task1_3_num2').textContent);
    const sum = num1 + num2;
    document.getElementById('task1_3_result').textContent = `Сумма: ${sum}`;
});

// 1.4 Сумма трех чисел в div
document.getElementById('task1_4_button').addEventListener('click', function() {
    const num1 = parseInt(document.getElementById('task1_4_num1').textContent);
    const num2 = parseInt(document.getElementById('task1_4_num2').textContent);
    const num3 = parseInt(document.getElementById('task1_4_num3').textContent);
    const sum = num1 + num2 + num3;
    document.getElementById('task1_4_sumDiv').textContent = `Сумма трех чисел: ${sum}`;
});

// 1.5 Увеличить счетчик на 1
document.getElementById('task1_5_button').addEventListener('click', function() {
    const counterElem = document.getElementById('task1_5_counter');
    let currentValue = parseInt(counterElem.textContent);
    currentValue++;
    counterElem.textContent = currentValue;
});

// 1.6 Добавить восклицательный знак
document.getElementById('task1_6_button').addEventListener('click', function() {
    const textElem = document.getElementById('task1_6_text');
    textElem.textContent += '!';
});

// === ЗАДАЧИ ГРУППЫ 2 (Атрибуты) ===

// 2.1 Показать атрибут type инпута
document.getElementById('task2_1_button').addEventListener('click', function() {
    const input = document.getElementById('task2_1_elem');
    const typeValue = input.getAttribute('type');
    document.getElementById('task2_1_result').textContent = `Атрибут type: ${typeValue}`;
});

// 2.2 Изменить type на submit
document.getElementById('task2_2_button').addEventListener('click', function() {
    const input = document.getElementById('task2_2_elem');
    input.setAttribute('type', 'submit');
    input.value = 'Отправить';
});

// 2.3 Показать href ссылки
document.getElementById('task2_3_button').addEventListener('click', function() {
    const link = document.getElementById('task2_3_link');
    const hrefValue = link.getAttribute('href');
    document.getElementById('task2_3_result').textContent = `Адрес ссылки: ${hrefValue}`;
});

// 2.4 Добавить адрес к тексту ссылки
document.getElementById('task2_4_button').addEventListener('click', function() {
    const link = document.getElementById('task2_4_link');
    const hrefValue = link.getAttribute('href');
    const currentText = link.textContent;
    link.textContent = `${currentText} (${hrefValue})`;
});

// 2.5 Показать путь к картинке
document.getElementById('task2_5_button').addEventListener('click', function() {
    const img = document.getElementById('task2_5_img');
    const srcValue = img.getAttribute('src');
    document.getElementById('task2_5_result').textContent = `Путь к картинке: ${srcValue}`;
});

// 2.6 Установить ширину картинки в 300px
document.getElementById('task2_6_button').addEventListener('click', function() {
    const img = document.getElementById('task2_6_img');
    img.setAttribute('width', '300');
});

// 2.7 Удвоить ширину картинки
document.getElementById('task2_7_button').addEventListener('click', function() {
    const img = document.getElementById('task2_7_img');
    const currentWidth = parseInt(img.getAttribute('width'));
    img.setAttribute('width', (currentWidth * 2).toString());
});

// 2.8 Переключение картинок
document.getElementById('task2_8_button1').addEventListener('click', function() {
    const img = document.getElementById('task2_8_img');
    img.setAttribute('src', 'https://via.placeholder.com/200/ff0000');
    img.setAttribute('alt', 'Красная картинка');
});

document.getElementById('task2_8_button2').addEventListener('click', function() {
    const img = document.getElementById('task2_8_img');
    img.setAttribute('src', 'https://via.placeholder.com/200/0000ff');
    img.setAttribute('alt', 'Синяя картинка');
});

// === ЗАДАЧИ ГРУППЫ 3 (Работа с формами) ===

// 3.1 Записать текст в инпут
document.getElementById('task3_1_button').addEventListener('click', function() {
    const input = document.getElementById('task3_1_input');
    input.value = 'Новый текст, записанный через JavaScript!';
});

// 3.2 Текст из инпута в абзац
document.getElementById('task3_2_button').addEventListener('click', function() {
    const input = document.getElementById('task3_2_input');
    const result = document.getElementById('task3_2_result');
    result.textContent = input.value || 'Вы не ввели текст!';
});

// 3.3 Квадрат числа
document.getElementById('task3_3_button').addEventListener('click', function() {
    const input1 = document.getElementById('task3_3_input1');
    const input2 = document.getElementById('task3_3_input2');
    const number = parseFloat(input1.value);
    
    if (!isNaN(number)) {
        input2.value = number * number;
    } else {
        input2.value = 'Ошибка: введите число';
    }
});

// 3.4 Поменять значения местами
document.getElementById('task3_4_button').addEventListener('click', function() {
    const input1 = document.getElementById('task3_4_input1');
    const input2 = document.getElementById('task3_4_input2');
    
    const temp = input1.value;
    input1.value = input2.value;
    input2.value = temp;
});

// 3.5 Среднее арифметическое
document.getElementById('task3_5_button').addEventListener('click', function() {
    const inputs = [
        document.getElementById('task3_5_input1'),
        document.getElementById('task3_5_input2'),
        document.getElementById('task3_5_input3'),
        document.getElementById('task3_5_input4'),
        document.getElementById('task3_5_input5')
    ];
    
    let sum = 0;
    let count = 0;
    
    for (let i = 0; i < inputs.length; i++) {
        const value = parseFloat(inputs[i].value);
        if (!isNaN(value)) {
            sum += value;
            count++;
        }
    }
    
    const result = document.getElementById('task3_5_result');
    
    if (count > 0) {
        const average = sum / count;
        result.textContent = `Среднее арифметическое: ${average.toFixed(2)}`;
    } else {
        result.textContent = 'Пожалуйста, введите хотя бы одно число';
    }
});

// === ЗАДАЧИ ГРУППЫ 4 (События фокуса) ===

// 4.1 Фокус инпута
document.getElementById('task4_1_input').addEventListener('focus', function() {
    this.value = '1';
});
document.getElementById('task4_1_input').addEventListener('blur', function() {
    this.value = '2';
});

// 4.2 Квадрат числа при потере фокуса
document.getElementById('task4_2_input').addEventListener('blur', function() {
    const num = parseFloat(this.value);
    if (!isNaN(num)) {
        document.getElementById('task4_2_result').textContent = `Квадрат: ${num * num}`;
    }
});

// 4.3 Очистка при фокусе
document.getElementById('task4_3_input').addEventListener('focus', function() {
    this.value = '';
});

// === ЗАДАЧИ ГРУППЫ 5 (Классы) ===

// 5.1 Прочитать атрибут class
document.getElementById('task5_1_button').addEventListener('click', function() {
    const className = document.getElementById('task5_1_elem').getAttribute('class');
    document.getElementById('task5_1_result').textContent = `Class: ${className}`;
});

// 5.2 Установить class
document.getElementById('task5_2_button').addEventListener('click', function() {
    document.getElementById('task5_2_elem').setAttribute('class', 'new-class');
    document.getElementById('task5_2_elem').textContent = 'Класс установлен!';
});

// 5.3 Получить массив классов
document.getElementById('task5_3_button').addEventListener('click', function() {
    const classes = document.getElementById('task5_3_elem').getAttribute('class').split(' ');
    document.getElementById('task5_3_result').textContent = `Классы: [${classes.join(', ')}]`;
});

// === ЗАДАЧИ ГРУППЫ 6 (This и цепочки) ===

// 6.1 Картинка (вывод src в консоль)
console.log('6.1: Путь к картинке:', document.querySelector('#task6_1_image').src);

// 6.2 Фокус с this
document.getElementById('task6_2_input').addEventListener('focus', function() {
    this.value = '1';
});
document.getElementById('task6_2_input').addEventListener('blur', function() {
    this.value = '2';
});

// 6.3 Увеличение значения кнопки
document.getElementById('task6_3_button').addEventListener('click', function() {
    this.textContent = parseInt(this.textContent) + 1;
});

// === ЗАДАЧИ ГРУППЫ 7 (Работа с группами элементов) ===

// 7.1 Восклицательный знак для всех абзацев
document.querySelectorAll('.task7_1_p').forEach(p => {
    p.addEventListener('click', function() {
        this.textContent += '!';
    });
});

// 7.2 Квадрат числа в инпутах при потере фокуса
document.querySelectorAll('.task7_2_input').forEach(input => {
    input.addEventListener('blur', function() {
        const num = parseFloat(this.value);
        if (!isNaN(num)) {
            this.value = num * num;
        }
    });
});

// === ЗАДАЧИ ГРУППЫ 8 (Массовые операции) ===

// 8.1 Установить текст 'text' для всех абзацев
document.getElementById('task8_1_button').addEventListener('click', function() {
    document.querySelectorAll('.task8_1_p').forEach(p => {
        p.textContent = 'text';
    });
});

// 8.2 Нумерация абзацев
document.getElementById('task8_2_button').addEventListener('click', function() {
    document.querySelectorAll('.task8_2_p').forEach((p, index) => {
        p.textContent += ` (${index + 1})`;
    });
});

// 8.3 Сумма чисел из инпутов
document.getElementById('task8_3_button').addEventListener('click', function() {
    let sum = 0;
    document.querySelectorAll('.task8_3_input').forEach(input => {
        sum += parseFloat(input.value) || 0;
    });
    document.getElementById('task8_3_result').textContent = `Сумма: ${sum}`;
});

// === ЗАДАЧИ ГРУППЫ 9 (Общие функции) ===

// 9.1 Увеличение значения инпутов при потере фокуса
function increaseValue() {
    this.value = Number(this.value) + 1;
}
document.querySelectorAll('.task9_1_input').forEach(input => {
    input.addEventListener('blur', increaseValue);
});

// 9.2 Квадрат чисел в абзацах при клике
document.querySelectorAll('.task9_2_p').forEach(p => {
    p.addEventListener('click', function() {
        const num = parseFloat(this.textContent);
        if (!isNaN(num)) {
            this.textContent = num * num;
        }
    });
});

// === ЗАДАЧИ ГРУППЫ 10 (Анонимные функции) ===

// 10.1 Увеличение чисел в div при клике
document.querySelectorAll('.task10_1_div').forEach(div => {
    div.addEventListener('click', function() {
        this.textContent = parseInt(this.textContent) + 1;
    });
});

// === ЗАДАЧИ ГРУППЫ 11 (Однократные события) ===

// 11.1 Добавить адрес ссылки (однократно)
document.getElementById('task11_1_button').addEventListener('click', function() {
    const link = document.getElementById('task11_1_link');
    const href = link.getAttribute('href');
    link.textContent += ` (${href})`;
    this.disabled = true;
    this.textContent = 'Адрес добавлен';
});

// 11.2 Увеличение до 10
document.getElementById('task11_2_button').addEventListener('click', function handler() {
    const newValue = parseInt(this.textContent) + 1;
    this.textContent = newValue;
    if (newValue >= 10) {
        this.removeEventListener('click', handler);
        this.textContent = 'Достигнут предел 10';
    }
});

// === ЗАДАЧИ ГРУППЫ 12 (Однократные клики) ===

// 12.1 Восклицательный знак (однократно)
document.querySelectorAll('.task12_1_p').forEach(p => {
    p.addEventListener('click', function handler() {
        this.textContent += '!';
        this.removeEventListener('click', handler);
    });
});

// === ЗАДАЧИ ГРУППЫ 13 (Работа со списками) ===

// 13.1 Увеличение чисел в списке
document.querySelectorAll('#task13_1_list li').forEach(li => {
    li.addEventListener('click', function() {
        this.textContent = parseInt(this.textContent) + 1;
    });
});

// 13.2 Увеличение (однократно)
document.querySelectorAll('#task13_2_list li').forEach(li => {
    li.addEventListener('click', function handler() {
        this.textContent = parseInt(this.textContent) + 1;
        this.removeEventListener('click', handler);
    });
});

// 13.3 Увеличение до 10
document.querySelectorAll('#task13_3_list li').forEach(li => {
    li.addEventListener('click', function() {
        const value = parseInt(this.textContent);
        if (value < 10) {
            this.textContent = value + 1;
        }
    });
});

// === ЗАДАЧИ ГРУППЫ 14 (Работа с вводом) ===

// 14.1 Значение инпута в абзац при потере фокуса
document.getElementById('task14_1_input').addEventListener('blur', function() {
    document.getElementById('task14_1_result').textContent += this.value + ' ';
});

// 14.2 Сумма чисел из инпутов
document.getElementById('task14_2_button').addEventListener('click', function() {
    let sum = 0;
    document.querySelectorAll('.task14_2_input').forEach(input => {
        sum += parseFloat(input.value) || 0;
    });
    document.getElementById('task14_2_result').textContent = `Сумма: ${sum}`;
});

// 14.3 Сумма цифр числа
document.getElementById('task14_3_input').addEventListener('blur', function() {
    const numStr = this.value.toString();
    let sum = 0;
    for (let char of numStr) {
        if (!isNaN(parseInt(char))) {
            sum += parseInt(char);
        }
    }
    document.getElementById('task14_3_result').textContent = `Сумма цифр: ${sum}`;
});

// 14.4 Среднее арифметическое чисел через запятую
document.getElementById('task14_4_input').addEventListener('blur', function() {
    const numbers = this.value.split(',').map(num => parseFloat(num.trim())).filter(num => !isNaN(num));
    if (numbers.length > 0) {
        const sum = numbers.reduce((a, b) => a + b, 0);
        const average = sum / numbers.length;
        document.getElementById('task14_4_result').textContent = `Среднее: ${average.toFixed(2)}`;
    } else {
        document.getElementById('task14_4_result').textContent = 'Введите числа через запятую';
    }
});

// === ЗАДАЧИ ГРУППЫ 15 (Обработка текста) ===

// 15.5 Разделение ФИО
document.getElementById('task15_5_input').addEventListener('blur', function() {
    const fio = this.value.split(' ');
    if (fio.length >= 3) {
        document.getElementById('task15_5_lastname').value = fio[0];
        document.getElementById('task15_5_firstname').value = fio[1];
        document.getElementById('task15_5_middlename').value = fio[2];
    }
});

// 15.6 ФИО с заглавных букв
document.getElementById('task15_6_input').addEventListener('blur', function() {
    const words = this.value.split(' ');
    const capitalized = words.map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    );
    this.value = capitalized.join(' ');
});

// 15.7 Количество слов
document.getElementById('task15_7_input').addEventListener('blur', function() {
    const words = this.value.trim().split(/\s+/).filter(word => word.length > 0);
    document.getElementById('task15_7_result').textContent = `Количество слов: ${words.length}`;
});

// 15.8 Формат даты (dd.mm.yyyy → yyyy-mm-dd)
document.getElementById('task15_8_input').addEventListener('blur', function() {
    const parts = this.value.split('.');
    if (parts.length === 3) {
        this.value = `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
});

// === ЗАДАЧИ ГРУППЫ 16 (Разные задачи) ===

// 16.9 Проверка палиндрома
document.getElementById('task16_9_button').addEventListener('click', function() {
    const word = document.getElementById('task16_9_input').value.toLowerCase();
    const reversed = word.split('').reverse().join('');
    document.getElementById('task16_9_result').textContent = 
        word === reversed ? '✓ Палиндром' : '✗ Не палиндром';
});

// 16.10 Проверка на цифру 3
document.getElementById('task16_10_input').addEventListener('blur', function() {
    const hasThree = this.value.toString().includes('3');
    document.getElementById('task16_10_result').textContent = 
        hasThree ? 'Содержит цифру 3' : 'Не содержит цифру 3';
});

// 16.11 Нумерация абзацев
document.getElementById('task16_11_button').addEventListener('click', function() {
    document.querySelectorAll('.task16_11_p').forEach((p, index) => {
        p.textContent += ` (${index + 1})`;
    });
});

// 16.12 Добавить href к тексту ссылок
document.querySelectorAll('.task16_12_link').forEach(link => {
    const href = link.getAttribute('href');
    link.textContent += ` (${href})`;
});

// 16.13 Стрелка для http ссылок
document.querySelectorAll('.task16_13_link').forEach(link => {
    if (link.getAttribute('href').startsWith('http://')) {
        link.innerHTML += ' &rarr;';
    }
});

// 16.14 Квадрат числа в абзацах при клике
document.querySelectorAll('.task16_14_p').forEach(p => {
    p.addEventListener('click', function() {
        const num = parseFloat(this.textContent);
        if (!isNaN(num)) {
            this.textContent = num * num;
        }
    });
});

// 16.15 Определение дня недели
document.getElementById('task16_15_input').addEventListener('blur', function() {
    const parts = this.value.split('.');
    if (parts.length === 3) {
        const date = new Date(parts[2], parts[1] - 1, parts[0]);
        const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
        document.getElementById('task16_15_result').textContent = days[date.getDay()];
    }
});

// 16.16 Кнопки +1/-1
document.getElementById('task16_16_plus').addEventListener('click', function() {
    const input = document.getElementById('task16_16_input');
    input.value = parseInt(input.value) + 1;
});
document.getElementById('task16_16_minus').addEventListener('click', function() {
    const input = document.getElementById('task16_16_input');
    const newValue = parseInt(input.value) - 1;
    input.value = newValue >= 0 ? newValue : 0;
});

// === ЗАДАЧИ ГРУППЫ 17 (Счетчики и генерация) ===

// 17.17 Счетчик кликов по абзацам
let clickCount = 0;
document.querySelectorAll('.task17_17_p').forEach(p => {
    p.addEventListener('click', function() {
        clickCount++;
        document.getElementById('task17_17_counter').value = clickCount;
    });
});

// 17.18 Обрезка текста до 10 символов
document.getElementById('task17_18_button').addEventListener('click', function() {
    document.querySelectorAll('.task17_18_div').forEach(div => {
        if (div.textContent.length > 10) {
            div.textContent = div.textContent.substring(0, 10) + '...';
        }
    });
});

// 17.19 Генерация случайной строки
document.getElementById('task17_19_button').addEventListener('click', function() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 8; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById('task17_19_input').value = result;
});

// 17.20 Перемешивание строки
document.getElementById('task17_20_button').addEventListener('click', function() {
    const input = document.getElementById('task17_20_input');
    const chars = input.value.split('');
    for (let i = chars.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    input.value = chars.join('');
});

// === ЗАДАЧИ ГРУППЫ 18 (Математические задачи) ===

// 18.21 Конвертация Фаренгейт → Цельсий
document.getElementById('task18_21_button').addEventListener('click', function() {
    const fahrenheit = parseFloat(document.getElementById('task18_21_input').value);
    const celsius = (fahrenheit - 32) * 5/9;
    document.getElementById('task18_21_result').textContent = `${fahrenheit}°F = ${celsius.toFixed(2)}°C`;
});

// 18.22 Вычисление факториала
document.getElementById('task18_22_button').addEventListener('click', function() {
    const num = parseInt(document.getElementById('task18_22_input').value);
    if (num < 0) {
        document.getElementById('task18_22_result').textContent = 'Факториал определен только для неотрицательных чисел';
        return;
    }
    let factorial = 1;
    for (let i = 2; i <= num; i++) {
        factorial *= i;
    }
    document.getElementById('task18_22_result').textContent = `${num}! = ${factorial}`;
});

// 18.23 Решение квадратного уравнения
document.getElementById('task18_23_button').addEventListener('click', function() {
    const a = parseFloat(document.getElementById('task18_23_a').value);
    const b = parseFloat(document.getElementById('task18_23_b').value);
    const c = parseFloat(document.getElementById('task18_23_c').value);
    
    if (a === 0) {
        document.getElementById('task18_23_result').textContent = 'Это не квадратное уравнение (a = 0)';
        return;
    }
    
    const discriminant = b * b - 4 * a * c;
    let result = '';
    
    if (discriminant > 0) {
        const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        result = `Два корня: x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;
    } else if (discriminant === 0) {
        const x = -b / (2 * a);
        result = `Один корень: x = ${x.toFixed(2)}`;
    } else {
        result = 'Нет действительных корней';
    }
    
    document.getElementById('task18_23_result').textContent = result;
});

// Инициализация сообщения в консоль
console.log('JavaScript загружен и готов к работе!');
console.log('Все задачи пронумерованы и используют уникальные ID.');

//Атрибуты------------------------------------------------------------------


let elem = document.querySelector('#elem');
let value = elem.getAttribute('value');

console.log(value);
let wwwzzz = elem.getAttribute('.www zzz');
console.log(wwwzzz);
elem.setAttribute('value', '!!!');
elem.setAttribute('class', 'valid');
elem.removeAttribute('value');
elem.hasAttribute('value');

        document.getElementById('elem').addEventListener('click', function() {
            const dataText = this.getAttribute('data-text');
            this.textContent += dataText;
        });

       
        document.querySelectorAll('div[data-num]').forEach(div => {
            div.addEventListener('click', function() {
                const dataNum = this.getAttribute('data-num');
                this.textContent += dataNum;
            });
        });


        const clickCounter = document.getElementById('clickCounter');
        const showClicks = document.getElementById('showClicks');
        const clickResult = document.getElementById('clickResult');

        clickCounter.addEventListener('click', function() {
            let count = parseInt(this.getAttribute('data-count')) || 0;
            count++;
            this.setAttribute('data-count', count);
        });

        showClicks.addEventListener('click', function() {
            const count = clickCounter.getAttribute('data-count');
            clickResult.textContent = `Количество кликов: ${count}`;
        });

           document.getElementById('elem4').addEventListener('blur', function() {
            const requiredLength = parseInt(this.getAttribute('data-length'));
            const actualLength = this.value.length;
            const errorElement = document.getElementById('error4');

            if (actualLength !== requiredLength) {
                errorElement.textContent = `Ошибка: нужно ввести ${requiredLength} символов, а введено ${actualLength}`;
            } else {
                errorElement.textContent = '';
            }
        });

  
        document.getElementById('elem5').addEventListener('blur', function() {
            const minLength = parseInt(this.getAttribute('data-min'));
            const maxLength = parseInt(this.getAttribute('data-max'));
            const actualLength = this.value.length;
            const errorElement = document.getElementById('error5');

            if (actualLength < minLength || actualLength > maxLength) {
                errorElement.textContent = `Ошибка: нужно ввести от ${minLength} до ${maxLength} символов, а введено ${actualLength}`;
            } else {
                errorElement.textContent = '';
            }

        });
        elem = document.querySelector('#elem');
        elem.addEventListener('click', function(){
            let res = elem.dataset.productPrice*elem.dataset.productAmount;
            console.log(res);
        });
         // Задача с data-атрибутами
        document.getElementById('setDataNum').addEventListener('click', function() {
            const paragraphs = document.querySelectorAll('.paragraph');
            paragraphs.forEach((paragraph, index) => {
                paragraph.setAttribute('data-num', index + 1);
            });
        });

        // Задачи с классами
        elem = document.getElementById('elem');
        const result = document.getElementById('result');

        document.getElementById('countClasses').addEventListener('click', function() {
            const classCount = elem.classList.length;
            result.textContent = `Количество классов: ${classCount}`;
        });

        document.getElementById('iterateClasses').addEventListener('click', function() {
            let classesList = 'Классы элемента: ';
            elem.classList.forEach(className => {
                classesList += className + ' ';
            });
            result.textContent = classesList;
        });

        document.getElementById('addClass').addEventListener('click', function() {
            elem.classList.add('xxx');
            result.textContent = 'Класс xxx добавлен';
        });

        document.getElementById('removeClasses').addEventListener('click', function() {
            elem.classList.remove('www', 'zzz');
            result.textContent = 'Классы www и zzz удалены';
        });

        document.getElementById('checkClass').addEventListener('click', function() {
            const hasClass = elem.classList.contains('ggg');
            result.textContent = hasClass ? 'Элемент содержит класс ggg' : 'Элемент не содержит класс ggg';
        });

        document.getElementById('toggleClass').addEventListener('click', function() {
            elem.classList.toggle('www');
            const hasClass = elem.classList.contains('www');
            result.textContent = hasClass ? 'Класс www добавлен' : 'Класс www удален';
        });

//Стилизация------------------------------------------------------------------

        document.getElementById('styleButton').addEventListener('click', function() {
            const div = document.getElementById('styledDiv');
            div.style.width = '300px';
            div.style.height = '150px';
            div.style.border = '2px solid #4CAF50';});
document.getElementById('styleButton').addEventListener('click', function() {
            const div = document.getElementById('styledDiv');
            
            div.style.fontSize = '20px';
            div.style.borderTop = '3px solid blue';
            div.style.backgroundColor = 'lightyellow';
            div.style.padding = '15px';
        });

        document.getElementById('floatButton').addEventListener('click', function() {
            const listItems = document.querySelectorAll('#floatList li');
            
            listItems.forEach(item => {
                item.style.cssFloat = 'left';
                item.style.marginRight = '10px';
            });
        });

      
        const textElem = document.getElementById('textElem');
        
        document.getElementById('underlineBtn').addEventListener('click', function() {
            textElem.style.textDecoration = 'underline';
        });
        
        document.getElementById('boldBtn').addEventListener('click', function() {
            textElem.style.fontWeight = 'bold';
        });
        
        document.getElementById('redBtn').addEventListener('click', function() {
            textElem.style.color = 'red';
        });

   
        const toggleText = document.getElementById('toggleText');
        
        document.getElementById('toggleUnderlineBtn').addEventListener('click', function() {
            if (toggleText.style.textDecoration === 'underline') {
                toggleText.style.textDecoration = 'none';
            } else {
                toggleText.style.textDecoration = 'underline';
            }
        });
        
        document.getElementById('toggleBoldBtn').addEventListener('click', function() {
            if (toggleText.style.fontWeight === 'bold') {
                toggleText.style.fontWeight = 'normal';
            } else {
                toggleText.style.fontWeight = 'bold';
            }
        });
        
        document.getElementById('toggleRedBtn').addEventListener('click', function() {
            if (toggleText.style.color === 'red') {
                toggleText.style.color = 'black';
            } else {
                toggleText.style.color = 'red';
            }
        });

//Поиск------------------------------------------------------------------

// берем список по id
let parent = document.querySelector('#elemList');

// 1. выделяем первый и последний элементы
parent.firstElementChild.style.color = 'red';
parent.lastElementChild.style.color = 'red';

// 2. выводим текст всех дочерних элементов
for (let elem of parent.children) {
    console.log(elem.textContent + '!');
}

// 3. устанавливаем рамку родителю списка
parent.parentElement.style.border = '2px solid red';

// 4. работа с ближайшими элементами (closest)
let elemDiv = document.getElementById('elemDiv');

let parentDiv = elemDiv.closest('div');
console.log('closest div:', parentDiv);

let parentWithClass = elemDiv.closest('.www');
console.log('closest .www:', parentWithClass);

// 5. соседи для одного из элементов li
let elemLi = document.getElementById('elemLi4');

if (elemLi.previousElementSibling) {
    elemLi.previousElementSibling.textContent += '!';
}

if (elemLi.nextElementSibling) {
    elemLi.nextElementSibling.textContent += '!';
}

if (elemLi.nextElementSibling && elemLi.nextElementSibling.nextElementSibling) {
    elemLi.nextElementSibling.nextElementSibling.textContent += '!';
}

// 6. поменять местами текст у соседей
let prev = elemLi.previousElementSibling;
let next = elemLi.nextElementSibling;

if (prev && next) {
    let tmp = prev.textContent;
    prev.textContent = next.textContent;
    next.textContent = tmp;
}

// 7. изменить текст элемента
elemLi.textContent = 'Какой-нибудь текст';

// 8. покрасить все <li> в красный
let liElements = document.getElementsByTagName('li');
for (let i = 0; i < liElements.length; i++) {
    liElements[i].style.color = 'red';
}

// 9. покрасить элементы с классом .www
let elementsWWW = document.getElementsByClassName('www');
for (let i = 0; i < elementsWWW.length; i++) {
    elementsWWW[i].style.color = 'red';
}

// 10. выбор элементов внутри #parent
parent = document.querySelector('#parent');

let elems1 = parent.getElementsByClassName('www');
let elems2 = parent.getElementsByClassName('ggg');

console.log(elems1, elems2);


//Узлы------------------------------------------------------------------

const elem = document.getElementById('elem');

// 1. Последний узел и последний элемент
console.log('lastChild:', elem.lastChild);            
console.log('lastElementChild:', elem.lastElementChild);

// 2. Соседи div
console.log('nextSibling:', elem.nextSibling);        
console.log('nextElementSibling:', elem.nextElementSibling);

console.log('previousSibling:', elem.previousSibling);
console.log('previousElementSibling:', elem.previousElementSibling);

// 3. Вывод всех childNodes
console.log('--- childNodes (все узлы) ---');
for (let node of elem.childNodes) {
    console.log(node);
}

// 4. Вывод имен всех узлов
console.log('--- nodeName каждого узла ---');
for (let node of elem.childNodes) {
    console.log(node.nodeName);
}

// 5. Вывод только элементов и текстовых узлов
console.log('--- только элементы и текстовые узлы ---');
for (let node of elem.childNodes) {
    if (node.nodeType === 1 || node.nodeType === 3) {
        console.log(node);
    }
}

// 6. Вывод текста или данных комментария
console.log('--- textContent или data ---');
for (let node of elem.childNodes) {
    console.log(node.textContent || node.data);
}

// 7. Вывод только текстовых и комментариев
console.log('--- текстовые узлы и комментарии ---');
for (let node of elem.childNodes) {
    if (node.nodeType === 3 || node.nodeType === 8) {
        console.log(node.data);
    }
}

// 8. Отдельная обработка типов 1/3
console.log('--- элементы и текст отдельно ---');
for (let node of elem.childNodes) {
    if (node.nodeType === 1) {
        console.log('Элемент:', node.textContent);
    } else if (node.nodeType === 3) {
        console.log('Текст:', node.data);
    }
}

// 9. Помечаем узлы их типами
console.log('--- модификация DOM: добавляем типы ---');
for (let node of elem.childNodes) {
    let type;
    switch(node.nodeType) {
        case 1: type = 'элемент'; break;
        case 3: type = 'текст'; break;
        case 8: type = 'комментарий'; break;
        default: type = 'другой тип';
    }
    
    if (node.nodeType === 1) {
        node.textContent += ` [${type}]`;
    } else if (node.nodeType === 3 || node.nodeType === 8) {
        node.data += ` [${type}]`;
    }
}

//Формы------------------------------------------------------------------



//Выпадающие списки------------------------------------------------------------------

// Базовые элементы
let select = document.querySelector('#select');
let text = document.querySelector('#text');
let button = document.querySelector('#button');

if (button && select && text) {
  button.addEventListener('click', function() {
    text.textContent = select.value;
  });
}

// Заполнение годов
let yearSelect = document.querySelector('#yearSelect');
let result = document.querySelector('#result');

if (yearSelect) {
  for (let year = 2020; year <= 2030; year++) {
    let option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.appendChild(option);
  }

  yearSelect.addEventListener('change', function() {
    let year = parseInt(this.value, 10);
    if (isNaN(year)) {
      result.textContent = '';
      return;
    }
    if (isLeapYear(year)) {
      result.textContent = `${year} год - високосный`;
    } else {
      result.textContent = `${year} год - не високосный`;
    }
  });
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// Выбор рабочего/выходного дня
let daySelect = document.querySelector('#daySelect');
let dayResult = document.querySelector('#dayResult');

if (daySelect && dayResult) {
  daySelect.addEventListener('change', function() {
    let dayNumber = parseInt(this.value, 10);
    if (!isNaN(dayNumber) && dayNumber >= 1 && dayNumber <= 5) {
      dayResult.textContent = 'Рабочий день';
    } else {
      dayResult.textContent = 'Выходной день';
    }
  });
}

// Установка текущего месяца
let monthSelect = document.querySelector('#monthSelect');
if (monthSelect) {
  let currentMonth = new Date().getMonth() + 1;
  // Проверяем, что опция с таким value существует
  let opt = Array.from(monthSelect.options).find(o => o.value === String(currentMonth));
  if (opt) monthSelect.value = String(currentMonth);
}

// numberInput -> select1 (0-based)
let numberInput = document.querySelector('#numberInput');
let select1 = document.querySelector('#select1');

if (numberInput && select1) {
  numberInput.addEventListener('blur', function() {
    let index = parseInt(this.value, 10);
    if (!isNaN(index) && index >= 0 && index < select1.options.length) {
      select1.selectedIndex = index;
    }
  });
}

// Установка текущего дня в daySelect2 (1..7)
let daySelect2 = document.querySelector('#daySelect2');
if (daySelect2) {
  let currentDay = new Date().getDay(); // 0..6 (0 = воскресенье)
  let dayNumber = currentDay === 0 ? 7 : currentDay;
  // Устанавливаем значение, если есть опция
  let opt2 = Array.from(daySelect2.options).find(o => o.value === String(dayNumber));
  if (opt2) daySelect2.value = String(dayNumber);
}

// Добавляем в текст опций select2 их value
let select2 = document.querySelector('#select2');
if (select2) {
  for (let i = 0; i < select2.options.length; i++) {
    let option = select2.options[i];
    option.textContent += ` [${option.value}]`;
  }
}

// Пометка select3: добавить '!' для выбранной, '?' для остальных
let select3 = document.querySelector('#select3');
if (select3) {
  for (let i = 0; i < select3.options.length; i++) {
    let option = select3.options[i];
    if (option.selected) {
      option.textContent += '!';
    } else {
      option.textContent += '?';
    }
  }
}

// lastButton -> выбрать последний option в select4
let select4 = document.querySelector('#select4');
let lastButton = document.querySelector('#lastButton');
if (select4 && lastButton) {
  lastButton.addEventListener('click', function() {
    let lastIndex = select4.options.length - 1;
    if (lastIndex >= 0) select4.selectedIndex = lastIndex;
  });
}

// showButton -> показать текст выбранной опции в select5
let select5 = document.querySelector('#select5');
let showButton = document.querySelector('#showButton');
let selectedText = document.querySelector('#selectedText');
if (select5 && showButton && selectedText) {
  showButton.addEventListener('click', function() {
    let selectedOption = select5.options[select5.selectedIndex];
    if (selectedOption) selectedText.textContent = selectedOption.textContent;
  });
}

// addButton -> добавить '!' к выбранной опции select6
let select6 = document.querySelector('#select6');
let addButton = document.querySelector('#addButton');
if (select6 && addButton) {
  addButton.addEventListener('click', function() {
    let selectedOption = select6.options[select6.selectedIndex];
    if (selectedOption) selectedOption.textContent += '!';
  });
}

//Объект Event------------------------------------------------------------------

document.querySelector('#elem1').addEventListener('click', function(event) {
    console.log('=== Объект Event ===');
    console.log(event);
    console.log('Тип события:', event.type);
    console.log('Целевой элемент:', event.target);
    console.log('Текущий элемент:', event.currentTarget);
});

let elem2 = document.querySelector('#elem2');
elem2.addEventListener('click', func2);
elem2.addEventListener('dblclick', func2);

function func2(event) {
    if (event.type === 'click') {
        this.style.backgroundColor = 'green';
    } else if (event.type === 'dblclick') {
        this.style.backgroundColor = 'red';
    }
}

document.querySelector('#elem3').addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    } else if (event.target.tagName === 'UL') {
        console.log('Клик по UL');
    }
});

document.querySelector('#input4').addEventListener('keydown', function(event) {
    document.querySelector('#output4').textContent = 
        `Клавиша: "${event.key}", Код: ${event.code}, Код клавиши: ${event.keyCode}`;
});

document.querySelector('#input5').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        document.querySelector('#text5').textContent = this.value;
        this.value = '';
    }
});

document.querySelector('#elem6').addEventListener('click', function(event) {
    if (event.altKey) {
        this.style.backgroundColor = 'red';
    }
});

document.querySelector('#elem7').addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        if (event.ctrlKey) {
            event.target.textContent += '1';
        } else if (event.shiftKey) {
            event.target.textContent += '2';
        }
    }
});



//Контекст------------------------------------------------------------------


document.querySelectorAll('#link1, #link2').forEach(link => {
    link.addEventListener('click', function(event) {
        event.preventDefault();
        this.textContent += ` (${this.href})`;
    });
});

document.querySelector('#sumLink').addEventListener('click', function(event) {
    event.preventDefault();
    let num1 = parseInt(document.querySelector('#num1').value) || 0;
    let num2 = parseInt(document.querySelector('#num2').value) || 0;
    document.querySelector('#result8').textContent = `Сумма: ${num1 + num2}`;
});

document.querySelector('#div1').addEventListener('click', function() {
    console.log('Клик на DIV 1');
});
document.querySelector('#div2').addEventListener('click', function() {
    console.log('Клик на DIV 2');
});
document.querySelector('#div3').addEventListener('click', function() {
    console.log('Клик на DIV 3');
});

document.querySelector('#div10').addEventListener('click', function(event) {
    console.log('Событие в:', event.target.tagName);
    
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    } else if (event.target.tagName === 'UL') {
        console.log('Клик по UL');
    }
});

document.querySelector('#div11').addEventListener('click', function() {
    console.log('Клик на DIV 1');
});
document.querySelector('#div12').addEventListener('click', function(event) {
    console.log('Клик на DIV 2');
    event.stopPropagation();
});
document.querySelector('#div13').addEventListener('click', function() {
    console.log('Клик на DIV 3');
});

let list12 = document.querySelector('#list12');
list12.addEventListener('click', function(event) {
    if (event.target.tagName === 'LI') {
        event.target.textContent += '!';
    }
});
document.querySelector('#addBtn12').addEventListener('click', function() {
    let newLi = document.createElement('li');
    newLi.textContent = 'Новый элемент';
    list12.appendChild(newLi);
});

let list13 = document.querySelector('#list13');
list13.addEventListener('click', function(event) {
    let li = event.target.closest('li');
    if (li) {
        li.innerHTML += '!';
    }
});
document.querySelector('#addBtn13').addEventListener('click', function() {
    let newLi = document.createElement('li');
    newLi.innerHTML = 'Новый элемент <i>курсив</i>';
    list13.appendChild(newLi);
});

function func14() {
    console.log(this.value);
}
func14.call(document.querySelector('#elem14_1'));
func14.call(document.querySelector('#elem14_2'));
func14.call(document.querySelector('#elem14_3'));

function func15(surname, name) {
    console.log(this.value + ', ' + name + ' ' + surname);
}
func15.call(document.querySelector('#elem15'), 'Smit', 'John');

function func16(surname, name) {
    console.log(this.value + ', ' + surname + ' ' + name);
}
func16.apply(document.querySelector('#elem16'), ['Smit', 'John']);

function func17(name, surname) {
    console.log(this.value + ', ' + name + ' ' + surname);
}
func17 = func17.bind(document.querySelector('#elem17'));
func17('John', 'Smit');
func17('Eric', 'Luis');




//Таймеры------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', function() {

// === №1⊗jsPmTrCn — обратный отсчёт от 100 (в консоль) ===
document.querySelector('#btn1').addEventListener('click', function() {
  let count = 100;
  const timer = setInterval(() => {
    console.log(count);
    count--;
  }, 1000);
});

// === №1⊗jsPmTrTS — от 10 до 0 с остановкой ===
document.querySelector('#btn2').addEventListener('click', function() {
  let count = 10;
  const timer = setInterval(() => {
    console.log(count);
    if (count <= 0) {
      clearInterval(timer);
    }
    count--;
  }, 1000);
});

// === №1⊗jsPmTrLB — кнопка для отсчёта от 100 ===
document.querySelector('#btn3').addEventListener('click', function() {
  let count = 100;
  setInterval(() => console.log(count--), 1000);
});

// === №1⊗jsPmTrML — предотвращение множественного запуска ===
let isRunning4 = false;
document.querySelector('#btn4').addEventListener('click', function() {
  if (isRunning4) return;
  isRunning4 = true;
  let count = 100;
  const timer = setInterval(() => {
    console.log(count--);
    if (count < 0) {
      clearInterval(timer);
      isRunning4 = false;
    }
  }, 1000);
});

// === №1⊗jsPmTrSB — старт/стоп с автоостановкой ===
let counter = 100;
let mainTimer = null;
const counterDisplay = document.querySelector('#counterDisplay');

document.querySelector('#startBtn').addEventListener('click', function() {
  if (mainTimer) return;
  counter = 100;
  counterDisplay.textContent = counter;
  mainTimer = setInterval(() => {
    counter--;
    counterDisplay.textContent = counter;
    if (counter <= 0) {
      clearInterval(mainTimer);
      mainTimer = null;
    }
  }, 1000);
});

document.querySelector('#stopBtn').addEventListener('click', function() {
  if (mainTimer) {
    clearInterval(mainTimer);
    mainTimer = null;
  }
});

// === №2–5⊗jsPmTrSB — исправленный таймер с ошибками ===
let fixTimer = null;
document.querySelector('#startFix').addEventListener('click', function() {
  if (fixTimer) return;
  fixTimer = setInterval(() => {
    let date = new Date();
    console.log(`${date.getMinutes()}:${date.getSeconds()}`);
  }, 1000);
});
document.querySelector('#stopFix').addEventListener('click', function() {
  if (fixTimer) {
    clearInterval(fixTimer);
    fixTimer = null;
  }
});

// === №6⊗jsPmTrSB — старт/стоп с переподключением ===
let reTimer = null;
const startReBtn = document.querySelector('#startRe');
const stopReBtn = document.querySelector('#stopRe');

function startReCount() {
  if (reTimer) return;
  reTimer = setInterval(() => console.log('Тик!'), 1000);
  startReBtn.removeEventListener('click', startReCount);
}
function stopReCount() {
  if (reTimer) {
    clearInterval(reTimer);
    reTimer = null;
    startReBtn.addEventListener('click', startReCount);
  }
}
startReBtn.addEventListener('click', startReCount);
stopReBtn.addEventListener('click', stopReCount);

// === №1⊗jsPmTrDm — таймер для инпута (запускается сразу, как в условии) ===
const inputDm = document.querySelector('#inputDm');
if (inputDm) { // защита от null
  let dmTimer = setInterval(() => {
    let val = Number(inputDm.value);
    if (val <= 0) {
      clearInterval(dmTimer);
      return;
    }
    inputDm.value = val - 1;
  }, 1000);
}

// === №1⊗jsPmTrTCL — кнопка с увеличением значения (с сохранением this) ===
const elemBtn = document.querySelector('#elem');
if (elemBtn) {
  elemBtn.addEventListener('click', function() {
    const btn = this;
    setInterval(() => {
      btn.value = Number(btn.value) + 1;
    }, 1000);
  });
}

// === Практика DOM ===
// №1⊗jsPmTrPr — увеличение числа в абзаце
const btnPara1 = document.querySelector('#btnPara1');
if (btnPara1) {
  btnPara1.addEventListener('click', function() {
    const para = document.querySelector('#para1');
    if (para) {
      setInterval(() => {
        para.textContent = Number(para.textContent) + 1;
      }, 1000);
    }
  });
}

// №2⊗jsPmTrPr — уменьшение до 0
const btnPara2 = document.querySelector('#btnPara2');
if (btnPara2) {
  btnPara2.addEventListener('click', function() {
    const para = document.querySelector('#para2');
    if (para) {
      const timer = setInterval(() => {
        let val = Number(para.textContent);
        if (val <= 0) {
          clearInterval(timer);
          return;
        }
        para.textContent = val - 1;
      }, 1000);
    }
  });
}

// №3⊗jsPmTrPr — квадрат числа
const inputSquare = document.querySelector('#inputSquare');
if (inputSquare) {
  setInterval(() => {
    const num = Number(inputSquare.value) || 0;
    const squareResult = document.querySelector('#squareResult');
    if (squareResult) {
      squareResult.textContent = num * num;
    }
  }, 1000);
}

// №4⊗jsPmTrPr — отсчёт по потере фокуса
const inputCountdown = document.querySelector('#inputCountdown');
const countdownText = document.querySelector('#countdownText');
if (inputCountdown && countdownText) {
  inputCountdown.addEventListener('blur', function() {
    let count = Number(this.value) || 0;
    countdownText.textContent = count;
    if (count <= 0) return;
    const timer = setInterval(() => {
      count--;
      countdownText.textContent = count;
      if (count <= 0) clearInterval(timer);
    }, 1000);
  });
}

// №5⊗jsPmTrPr — установка и отсчёт
const inputToPara = document.querySelector('#inputToPara');
const paraCountdown = document.querySelector('#paraCountdown');
let paraTimer = null;
const btnSetPara = document.querySelector('#btnSetPara');
if (btnSetPara && inputToPara && paraCountdown) {
  btnSetPara.addEventListener('click', function() {
    if (paraTimer) clearInterval(paraTimer);
    let count = Number(inputToPara.value) || 0;
    paraCountdown.textContent = count;
    if (count <= 0) return;
    paraTimer = setInterval(() => {
      count--;
      paraCountdown.textContent = count;
      if (count <= 0) clearInterval(paraTimer);
    }, 1000);
  });
}

// №6⊗jsPmTrPr — бесконечный счётчик
let infTimer = null;
const btnStartInf = document.querySelector('#btnStartInf');
const btnStopInf = document.querySelector('#btnStopInf');
const infiniteCounter = document.querySelector('#infiniteCounter');
if (btnStartInf && btnStopInf && infiniteCounter) {
  btnStartInf.addEventListener('click', function() {
    if (infTimer) return;
    let count = 0;
    infTimer = setInterval(() => {
      infiniteCounter.textContent = ++count;
    }, 1000);
  });
  btnStopInf.addEventListener('click', function() {
    if (infTimer) {
      clearInterval(infTimer);
      infTimer = null;
    }
  });
}

// №7⊗jsPmTrPr — мигающий цвет
let isRed = true;
const colorToggle = document.querySelector('#colorToggle');
if (colorToggle) {
  setInterval(() => {
    colorToggle.style.color = isRed ? 'green' : 'red';
    isRed = !isRed;
  }, 1000);
}

// №8⊗jsPmTrPr — часы
const clock = document.querySelector('#clock');
if (clock) {
  setInterval(() => {
    const now = new Date();
    clock.textContent = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
  }, 1000);
}

// №1⊗jsPmTrDl — сообщение через 10 сек
setTimeout(() => {
  const delayedMessage = document.querySelector('#delayedMessage');
  if (delayedMessage) {
    delayedMessage.textContent = 'Прошло 10 секунд!';
  }
}, 10000);

// №1⊗jsPmTrDT — рекурсивный таймер: 0, 1, 2, 3... каждую секунду
let step = 0;
(function tick() {
  console.log(step);
  step++;
  setTimeout(tick, 1000);
})();

// === Создание элементов ===
// №1⊗jsPmMnCIE
const list1 = document.querySelector('#list1');
if (list1) {
  const li1 = document.createElement('li');
  li1.textContent = 'item';
  list1.appendChild(li1);
}

// №2⊗jsPmMnCIE
const addLiBtn = document.querySelector('#addLiBtn');
const list2 = document.querySelector('#list2');
if (addLiBtn && list2) {
  addLiBtn.addEventListener('click', function() {
    const li = document.createElement('li');
    li.textContent = 'item';
    list2.appendChild(li);
  });
}

});



//Манипулирование элементами------------------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {

// 455.1
document.getElementById("btn4551").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "item";
  document.getElementById("ol4551").appendChild(li);
});

// 455.2
document.getElementById("btn4552").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "item";
  document.getElementById("ol4552").appendChild(li);
});

// 456
document.getElementById("btn456").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "item";
  li.addEventListener("click", () => li.textContent += "!");
  document.getElementById("ol456").appendChild(li);
});

// 457
document.getElementById("btn457").addEventListener("click", () => {
  const ul = document.getElementById("ul457");
  ul.innerHTML = "";
  for (let i = 1; i <= 10; i++) {
    const li = document.createElement("li");
    li.textContent = i;
    ul.appendChild(li);
  }
});

// 458
document.getElementById("btn458").addEventListener("click", () => {
  const wrap = document.getElementById("inputs458");
  const out = document.getElementById("out458");
  wrap.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const input = document.createElement("input");
    input.placeholder = `input ${i}`;
    input.addEventListener("blur", () => out.textContent = input.value);
    wrap.appendChild(input);
    wrap.appendChild(document.createElement("br"));
  }
});

// 459.1
document.getElementById("ul459-1").addEventListener("click", (e) => {
  if (e.target.tagName === "LI") e.target.remove();
});

// 459.2
document.getElementById("btn459-2").addEventListener("click", () => {
  const parent = document.getElementById("parent459");
  if (parent.lastElementChild) parent.lastElementChild.remove();
});

// 460
document.getElementById("btn460").addEventListener("click", () => {
  const ul = document.getElementById("ul460");
  const first = document.createElement("li");
  first.textContent = "start";
  ul.insertBefore(first, ul.firstElementChild);

  const last = document.createElement("li");
  last.textContent = "finish";
  ul.appendChild(last);
});

// 461
document.getElementById("btn461").addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "new";
  document.getElementById("parent461").insertBefore(
    li,
    document.getElementById("elem461")
  );
});

// 462
const elem462 = document.getElementById("elem462");

document.getElementById("btn462-before").addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = "!!! beforeBegin";
  elem462.insertAdjacentElement("beforeBegin", p);
});

document.getElementById("btn462-after").addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = "!!! afterEnd";
  elem462.insertAdjacentElement("afterEnd", p);
});

document.getElementById("btn462-afterBegin").addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = "!!! afterBegin";
  elem462.insertAdjacentElement("afterBegin", p);
});

document.getElementById("btn462-beforeEnd").addEventListener("click", () => {
  const p = document.createElement("p");
  p.textContent = "!!! beforeEnd";
  elem462.insertAdjacentElement("beforeEnd", p);
});

// 463
document.getElementById("btn463").addEventListener("click", () => {
  document.getElementById("elem463").insertAdjacentHTML(
    "beforeBegin",
    `<div class="www"><p>new</p><input></div>`
  );
});

// 464
document.getElementById("btn464").addEventListener("click", () => {
  const input = document.getElementById("input464");
  document.getElementById("wrap464").appendChild(
    input.cloneNode(true)
  );
});

// 465
document.getElementById("btn465").addEventListener("click", () => {
  const e = document.getElementById("elem465");
  console.log("matches .www =", e.matches(".www"));
  console.log("nodeName =", e.nodeName);

  const e1 = document.getElementById("elem1");
  const e2 = document.getElementById("elem2");
  console.log("elem1.contains(elem2) =", e1.contains(e2));
});

});




//Практика------------------------------------------------------------------


const $ = (sel) => document.querySelector(sel);
document.addEventListener("DOMContentLoaded", () => {
  // 466 — вывести содержимое ячеек
  const btn466 = $("#btn466");
  if (btn466) {
    btn466.onclick = () => {
      const nodes = document.querySelectorAll("#table466 td, #table466 th");
      nodes.forEach(td => console.log(td.textContent));
    };
  }
  // 467 — сумма таблицы
  const btn467 = $("#btn467");
  if (btn467) {
    btn467.onclick = () => {
      let sum = 0;
      document.querySelectorAll("#table467 td, #table467 th").forEach(td => {
        const v = Number(td.textContent);
        if (!isNaN(v)) sum += v;
      });
      const out = $("#sum467");
      if (out) out.textContent = sum;
    };
  }
  // 468 — умножить все td на 2
  const btn468 = $("#btn468");
  if (btn468) {
    btn468.onclick = () => {
      document.querySelectorAll("#table468 td").forEach(td => {
        const v = Number(td.textContent);
        if (!isNaN(v)) td.textContent = v * 2;
      });
    };
  }
  // 469 — td увеличивается на 1 по клику
  document.querySelectorAll("#table469 td").forEach(td => {
    td.addEventListener("click", () => {
      const v = Number(td.textContent);
      td.textContent = isNaN(v) ? td.textContent : v + 1;
    });
  });
  // 470 — по клику менять цвет ячейки
  document.querySelectorAll("#table470 td").forEach(td => {
    td.addEventListener("click", () => td.style.background = "red");
  });
  // 471 — сумма каждой строки в консоль
  const btn471 = $("#btn471");
  if (btn471) {
    btn471.onclick = () => {
      document.querySelectorAll("#table471 tr").forEach(tr => {
        let s = 0;
        tr.querySelectorAll("td").forEach(td => {
          const v = Number(td.textContent);
          if (!isNaN(v)) s += v;
        });
        console.log("Сумма строки:", s);
      });
    };
  }
  // 472 — добавить столбец с суммой строк
  const btn472 = $("#btn472");
  if (btn472) {
    btn472.onclick = () => {
      document.querySelectorAll("#table472 tr").forEach(tr => {
        let s = 0;
        tr.querySelectorAll("td").forEach(td => {
          const v = Number(td.textContent);
          if (!isNaN(v)) s += v;
        });
        const td = document.createElement("td");
        td.textContent = s;
        tr.appendChild(td);
      });
    };
  }
  // 473 — добавить строку
  const btn473 = $("#btn473");
  if (btn473) {
    btn473.onclick = () => {
      const tr = document.createElement("tr");
      tr.innerHTML = "<td>новая</td><td>строка</td>";
      const table = $("#table473");
      if (table) table.appendChild(tr);
    };
  }
  // 474 — по клику менять цвет строки
  document.querySelectorAll("#table474 tr").forEach(tr => {
    tr.addEventListener("click", () => tr.style.background = "lightblue");
  });
  // 475 — суммы строк в консоль
  const btn475 = $("#btn475");
  if (btn475) {
    btn475.onclick = () => {
      document.querySelectorAll("#table475 tr").forEach(tr => {
        let s = 0;
        tr.querySelectorAll("td").forEach(td => {
          const v = Number(td.textContent);
          if (!isNaN(v)) s += v;
        });
        console.log("Сумма:", s);
      });
    };
  }
  // 476 — создать таблицу NxM
  const btn476 = $("#btn476");
  if (btn476) {
    btn476.onclick = () => {
      const N = Math.max(0, parseInt($("#n476").value || 0, 10));
      const M = Math.max(0, parseInt($("#m476").value || 0, 10));
      const table = $("#table476");
      if (!table) return;
      table.innerHTML = "";
      for (let i = 0; i < N; i++) {
        const tr = document.createElement("tr");
        for (let j = 0; j < M; j++) {
          const td = document.createElement("td");
          td.textContent = "";
          tr.appendChild(td);
        }
        table.appendChild(tr);
      }
    };
  }
  // 477 — создать NxN квадрат и покрасить диагональ
  const btn477 = $("#btn477");
  if (btn477) {
    btn477.onclick = () => {
      const N = Math.max(0, parseInt($("#n477").value || 0, 10));
      const table = $("#table477");
      if (!table) return;
      table.innerHTML = "";
      for (let i = 0; i < N; i++) {
        const tr = document.createElement("tr");
        for (let j = 0; j < N; j++) {
          const td = document.createElement("td");
          td.textContent = Math.floor(Math.random() * 10);
          tr.appendChild(td);
        }
        table.appendChild(tr);
      }
    };
  }
  const btn477diag = $("#btn477diag");
  if (btn477diag) {
    btn477diag.onclick = () => {
      document.querySelectorAll("#table477 tr").forEach((tr, i) => {
        const td = tr.children[i];
        if (td) td.style.background = "yellow";
      });
    };
  }
  // 478 — сумма диагонали
  const btn478 = $("#btn478sum");
  if (btn478) {
    btn478.onclick = () => {
      let sum = 0;
      document.querySelectorAll("#table477 tr").forEach((tr, i) => {
        const td = tr.children[i];
        if (td) {
          const v = Number(td.textContent);
          if (!isNaN(v)) sum += v;
        }
      });
      const out = $("#out478");
      if (out) out.textContent = sum;
    };
  }
  // 479 — поменять первую и последнюю строку
  const btn479 = $("#btn479");
  if (btn479) {
    btn479.onclick = () => {
      const table = $("#table479");
      if (!table) return;
      const first = table.querySelector("tr:first-child");
      const last = table.querySelector("tr:last-child");
      if (first && last) table.insertBefore(last, first);
    };
  }
  // 480 — поменять первый и последний столбец
  const btn480 = $("#btn480");
  if (btn480) {
    btn480.onclick = () => {
      document.querySelectorAll("#table480 tr").forEach(tr => {
        const first = tr.children[0];
        const last = tr.children[tr.children.length - 1];
        if (first && last) tr.insertBefore(last, first);
      });
    };
  }

});




//Функции и DOM------------------------------------------------------------------


// ===== 487 =====
function setText(selector, text) {
  const elem = document.querySelector(selector);
  if (elem) elem.textContent = text;
}

function setAttr(selector, attr, value) {
  const elem = document.querySelector(selector);
  if (elem) elem.setAttribute(attr, value);
}

document.getElementById('btn487').onclick = () => {
  setText('#elem1', 'text1');
  setText('#elem2', 'text2');
  setAttr('#elem1', 'style', 'color:red');
};


// ===== 488 =====
function setTextAll(selector, text) {
  document.querySelectorAll(selector).forEach(e => e.textContent = text);
}

function appendText(selector, text) {
  document.querySelectorAll(selector).forEach(e => e.textContent += text);
}

document.getElementById('btn488').onclick = () => {
  setTextAll('.elem488', 'hello');
  appendText('.elem488', '!');
};


// ===== 489 / 490 =====
function forEachElem(selector, callback) {
  const elems = document.querySelectorAll(selector);
  elems.forEach((elem, index) => callback(elem, index));
}

document.getElementById('btn489').onclick = () => {
  forEachElem('.elem489', elem => elem.textContent += '!');
};

document.getElementById('btn490').onclick = () => {
  forEachElem('.elem490', (elem, index) => {
    elem.textContent = index + ' ' + elem.textContent;
  });
};


// ===== 491 =====
function appendTextElem(elem, text) {
  elem.textContent += text;
}

function setValue(input, value) {
  input.value = value;
}

document.getElementById('btn491').onclick = () => {
  document.querySelectorAll('.elem491')
    .forEach(p => appendTextElem(p, '!'));

  setValue(document.getElementById('input491'), 'готово');
};


// ===== 492 =====
function appendElem(ul, text) {
  const li = document.createElement('li');
  li.textContent = text;
  ul.appendChild(li);
}

document.getElementById('btn492').onclick = () => {
  const arr = ['one', 'two', 'three'];
  const ul = document.getElementById('ul492');
  ul.innerHTML = '';
  arr.forEach(item => appendElem(ul, item));
};


// ===== 493 / 494 =====
function createTable(rows, cols) {
  const table = document.createElement('table');

  for (let i = 0; i < rows; i++) {
    const tr = document.createElement('tr');
    for (let j = 0; j < cols; j++) {
      const td = document.createElement('td');
      td.textContent = i + ',' + j;
      tr.appendChild(td);
    }
    table.appendChild(tr);
  }

  return table;
}

document.getElementById('btn493').onclick = () => {
  const wrap = document.getElementById('wrap493');
  wrap.innerHTML = '';
  const table = createTable(3, 4);
  table.style.color = 'red';
  wrap.appendChild(table);
};


// ===== 495 =====
function createTableByArr(arr) {
  const table = document.createElement('table');

  arr.forEach(row => {
    const tr = document.createElement('tr');
    row.forEach(cell => {
      const td = document.createElement('td');
      td.textContent = cell;
      tr.appendChild(td);
    });
    table.appendChild(tr);
  });

  return table;
}

document.getElementById('btn495').onclick = () => {
  const data = [[1,2,3],[4,5,6],[7,8,9]];
  const wrap = document.getElementById('wrap495');
  wrap.innerHTML = '';
  wrap.appendChild(createTableByArr(data));
};


// ===== 496 =====
document.getElementById('btn496').onclick = () => {
  (function () {
    let str = 'локальная переменная';
    alert(str);
  })();
};





//Модули через замыкания------------------------------------------------------------------


// 499 — два независимых модуля 
(function () {
  const div = document.querySelector('#div1');
  div.onclick = () => div.textContent = div.textContent ** 2;
})();

(function () {
  const div = document.querySelector('#div2');
  div.onclick = () => div.textContent = div.textContent ** 3;
})();


// 500 — сумма инпутов 
(function () {
  const btn = document.querySelector('#btn500');
  const inputs = document.querySelectorAll('#i1, #i2, #i3');

  btn.onclick = () => {
    let sum = 0;
    inputs.forEach(i => sum += Number(i.value || 0));
    console.log(sum);
  };
})();


// 501 — передача родителя 
(function (root) {
  const parent = document.querySelector(root);
  const btn = parent.querySelector('#btn');
  const res = parent.querySelector('#res');

  btn.onclick = () => {
    let sum = 0;
    parent.querySelectorAll('div').forEach(div => {
      if (!isNaN(div.textContent)) sum += +div.textContent;
    });
    res.textContent = sum;
  };
})('#parent501');


// 502–503 — объект настроек + значения по умолчанию 
(function ({root, type = 'p', amount = 5}) {
  const parent = document.querySelector(root);
  for (let i = 1; i <= amount; i++) {
    const el = document.createElement(type);
    el.textContent = 'elem ' + i;
    parent.append(el);
  }
})({ root: '#parent503', amount: 3 });


// 504 — экспорт переменных и функций 
(function () {
  let str = 'module string';

  function funcA() {
    alert(str);
  }
  function funcB() {
    alert('вторая функция');
  }

  window.funcA = funcA;
  window.funcB = funcB;
})();


// 505 — экспорт объекта 
(function () {
  function func1() { alert('func1'); }
  function func2() { alert('func2'); }
  function func3() { alert('func3'); }

  window.module505 = { func1, func2, func3 };
})();


// 506 — библиотека math 
(function () {
  function square(num) {
    return num ** 2;
  }
  function cube(num) {
    return num ** 3;
  }
  function avg(arr) {
    return sum(arr) / arr.length;
  }
  function digitsSum(num) {
    return sum(String(num).split(''));
  }

  function sum(arr) {
    return arr.reduce((a, b) => a + Number(b), 0);
  }

  window.math = { square, cube, avg, digitsSum };
})();


*/