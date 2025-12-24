"use strict";

/*
let arr = [1, 2, 3, 4, 5];
console.log(arr[arr.length - 1]);
*/

/*
let arr = [1, 2, 3, 4, 5];
console.log(arr[0] + arr[1] + arr[2] + arr[3] + arr[4]);
*/

/*
let arr = [1, 2, 3, 4, 5];
console.log(arr.length);
 */

//let arr = [1, 2, 3, 4, 5];
//console.log(arr.length);

/**
 let test = 10;
let test1 = '123';
let test2 = 123;

if (test > 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test < 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test >= 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test <= 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test == 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test != 10) {
    console.log('+');
} else {
    console.log('-');
}

if (test2 > test1) {
    console.log('+');
} else {
    console.log('-');
}

if (test2 == test1) {
    console.log('+');
} else {
    console.log('-');
}



let num = 3;
let num1 = 1;
let num2 = 4;

if (num > 0 && num < 5) {
    console.log('+++');
} else {
    console.log('---');
}

if (num >= 10 && num <= 20) {
    console.log('+++');
} else {
    console.log('---');
}

if (num1 <= 1 && num2 >= 3) {
    console.log('+++');
} else {
    console.log('---');
}

if (!(num1 >= 0 || num2 <= 10)) {
	console.log('+++');
} else {
	console.log('---');
}


let test3 = true;

if (test3 === true) {
    console.log('++++');
} else {
    console.log('----');
}

if (test3 === false) {
    console.log('++++');
} else {
    console.log('----');
}

if (test3) {
	console.log('+++');
} else {
	console.log('---');
}

if (!test3) {
	console.log('+++');
} else {
	console.log('---');
}

if (!test3) {
	console.log('+++');
} else {
	console.log('---');
}

if (test3) {
	console.log('+++');
} else {
	console.log('---');
}

let test4 = true;
let test5 = true;

if (test4 && test5) {
	console.log('+++');
} else {
	console.log('---');
}

if (test4 && !test5) {
	console.log('+++');
} else {
	console.log('---');
}

if (!test4 && !test5) {
	console.log('+++');
} else {
	console.log('---');
}

if (test4 && test5) {
	console.log('+++');
} else {
	console.log('---');
}

if (test3 && test4 && test5) { 
	console.log('+++');
} else {
	console.log('---');
}

if (test3 || test4 && test5) { 
	console.log('+++');
} else {
	console.log('---');
}

if (test3 || !test4 && !test5) { 
	console.log('+++');
} else {
	console.log('---');
}

if (test == 10) {
    console.log('yes');
}

if (test > 0) 
	console.log('+++');
else 
	console.log('---');

if (test > 0) 
	console.log('+++');


let day = 13;

if (day >= 1 && day <= 10) {
    console.log('1 декада');
} else if (day >= 11 && day <= 20) {
    console.log('2 декада');
} else if (day >= 21 && day <= 31) {
    console.log('3 декада');
} else {
    console.log("Число не входит в декаду")
}



let num3 = 66;

if (num3 >= 10 && num3 <= 99) {
	let firstDigit = Math.floor(num3 / 10);
	let secondDigit = num3 % 10;
	let sum = firstDigit + secondDigit;

	if (sum <= 9) {
		console.log('сумма цифр однозначна ' + sum);
	} else {
		console.log('сумма цифр двухзначна ' + sum);
	}
} else {
    console.log("число не входит в диапазон от 10 до 99");
}

let lang = 'ru';

switch (lang) {
    case 'ru':
	    console.log('rus');
    break;
    case 'en':
        console.log('eng');
    break;
    case 'de':
        console.log('deu');
    break;
    default:
	    console.log('language not supported');
    break;
}

let num4 = 1;
let ress = num4 >= 0 ? '1' : '2';
console.log(ress);

let ab = 2 ** 4;
let ba = 4 ** 2;

console.log(ab != ba);

let ok = confirm("Вам есть уже 18 лет?");

if (ok) {
    console.log("Это текст для взрослых");
} else {
    console.log("Доступ запрещен!");
}



let age = 17;
let adult;

if (age >= 18) {
	adult = true;
} else {
	adult = false;
}

console.log(adult);
 

let age = 19;
let adult;
let resss;



if (age >= 18) {
	adult = true;
} else {
	adult = false;
}

console.log(adult);

if (age >= 18) {
	if (age <= 23) {
		resss = 'от 18 до 23';
	} else {
		resss = 'больше 23';
	}
} else {
	resss = 'меньше 18';
}

console.log(resss);


if (age >= 18) {
	if (age <= 23) {
		resss = 'от 18 до 23';
	} else {
		resss = 'больше 23';
	}
} else {
	resss = 'меньше 18';
}

console.log(resss);

let min = 0;

if (min >= 0 && min <= 19){
    console.log("1 треть");
} else if (min >= 20 && min <= 39) {
    console.log("2 треть");
} else if (min >= 40 && min <= 59) {
    console.log("3 треть");
} else {
    console.log("Число не входит в диапазон часа");
}

let arra = [
    1,
    2,
    3
];

if (arra.length === 3) {
    console.log(arra[0] + arra[1] + arra[2]);
}

let strr = "abx";

if (strr[0] === 'a') {
    console.log('a');
} 

if (strr[strr.length - 1] === 'x') {
    console.log('x');
} 

if (strr[0] === 'a' || strr[0] === 'b') {
    console.log('a');
} 


let numb = 54056;
let strrr = String(numb);

if (strrr[strrr.length - 1] == 0) {
    console.log("последняя цифра равна 0");
} else {
    console.log("последняя цифра не равна 0");
}

if (strrr[strrr.length - 1] == 0 || strrr[strrr.length - 1] == 2 || strrr[strrr.length - 1] == 4 || strrr[strrr.length - 1] == 6 || strrr[strrr.length - 1] == 8) {
    console.log("Четное");
} else {
    console.log("Нечетное");
}


let l = 180;
let rest = l % 2;
let restt = l % 3;

if (rest === 0) {
    console.log("Четное");
} else {
    console.log("Нечетное");
}

if (restt === 0) {
    console.log("Делится на 3");
} else {
    console.log("Не делится на 3");
}



//--------------------------------------------------------

let numm1 = 1;
let numm2 = 2;

if (numm1 + numm2 == 3) {
	console.log('+++');
} else {
	console.log('---');
}

let numb1 = '1';
let numb2 = '2';

if (Number(numb1) + Number(numb2) === 3) {
	console.log('+++');
} else {
	console.log('---');
}

if (Number(numb1) + Number(numb2) === 3) {
	console.log('+++');
} else {
	console.log('---');
}

let d = 123;

if (String(d)[0] == 1) {
	console.log('+++');
} else {
	console.log('---');
}

if (String(d)[0] == 1) {
	console.log('+++');
} else {
	console.log('---');
}

if (String(d)[0] == 1) {
	console.log('+++');
} else {
	console.log('---');
}


let first = String(l)[0];

if (first == 1) {
	console.log('+++');
} else {
	console.log('---');
}

let k = 12;

if (String(k).length === 2) {
	console.log('+++');
} else {
	console.log('---');
}

let stre = String(k);

if (stre.length === 2) {
	console.log('+++');
} else {
	console.log('---');
}

if (String(k).length === 2) {
	console.log('+++');
} else {
	console.log('---');
}

if (String(k).length === 2) {
	console.log('+++');
} else {
	console.log('---');
}

if (String(k).length === 2) {
	console.log('+++');
} else {
	console.log('---');
}

let numi = '123033'; 

let sum1 = +numi[0] + +numi[1] + +numi[2];
let sum2 = +numi[3] + +numi[4] + +numi[5];

if (sum1 == sum2) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}


let month = 5;

if (month == 1 || month == 2 || month == 12) {
    console.log("Зима");
} else if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Лето");
} else if (month >= 9 && month <= 11) {
    console.log("Осень");
} else {
    console.log("Число не входит в диапазон чисел месяцев");
}


let m = 'abcde';

if (m[0] == 'a') {
    console.log("a");
} else {
    console.log("ERRR");
}


let y = 123456;
let ys = String(y);

if (ys[0] == 1 || ys[0] == 2 || ys[0] == 3) {
    console.log("abc");
} else {
    console.log("ERRR");
}

let dy = String(d);
let summ = +dy[0] + +dy[1] + +dy[2];

console.log(summ);


let summ1 = +ys[0] + +ys[1] + +ys[2];
let summ2 = +ys[3] + +ys[4] + +ys[5];

if (sum1 == sum2) {
	console.log('суммы равны');
} else {
	console.log('суммы не равны');
}



console.log("--------------");

//--------------------------------ЦИКЛЫ-----------------------------------------------------


let arre = [
	'a',
	'b',
	'c',
	'd',
	'e'
];

for (let elem of arre) {
	console.log(elem);	
}

let objj = {
	x: 1,
	y: 2,
	z: 3
};

for (let key in objj) {
	console.log(key);
}

for (let key in objj) {
	console.log(objj[key]);
}

let i = 1;


 while (i <= 100) {
	console.log(i);
	i++;
}

while (i <= 33) {
	if (i >= 11) {
		console.log(i);
	}
	i++
} 
 

while (i <= 100) {
	console.log(101 - i);
	i++
}

let nuum = 1; 
let j = 0;

while (nuum <= 1000) {
	nuum *= 3;
	console.log(nuum);
	j++
}
console.log(j);


for (let i = 1; i <= 100; i++){
	console.log(i);
}

for (let i = 11; i <= 33; i++) {
	console.log(i);
}

for (let i = 0; i <= 100; i += 2){
	console.log(i);
}

for (let i = 1; i <= 99; i += 2){
	console.log(i);
}

for (let i = 100; i >= 0; i--){
	console.log(i);
}


let arrt = ['a', 'b', 'c', 'd', 'e'];

for (let i = 0; i < arrt.length; i++) {
	console.log(arrt[i]);
}

for (let i = 1; i < arrt.length - 1; i++) {
	console.log(arrt[i]);
}

for (let i = arrt.length - 1; i >= 0; i--) {
	console.log(arrt[i]);
}

for (let i = 0; i < arrt.length; i++) {
	console.log(arrt[i]);
}


let aarr = [2, 5, 9, 15, 1, 4];

for (let elem of aarr) {
	if (elem > 3 && elem < 10) {
		console.log(elem);
	}
}

let oobj = {a: 1, b: 2, c: 3, d: 4, e: 5};

for (let key in oobj) {
	if (oobj[key] % 2 == 1) {
		console.log(oobj[key]);
	}
}

let resu = 0;

for (let i = 2; i <= 100; i++) {
	if (i % 2 == 0) {
		resu += i;
	}
}

console.log(resu);

let rees = 0;

for (let i = 1; i <= 99; i++) {
	if (i % 2 !== 0) {
		rees += i;
	}
}

console.log(rees);

let rres = 1;

for (let i = 1; i <= 20; i++) {
	rres *= i;
}

console.log(rres);



let ar = [2, 5, 9, 3, 1, 4];
let resul = 0;
let r = 0;
let sumqua = 0;
let prod = 1;

for (let elem of ar) {
	resul += elem;
}

for (let elem of ar) {
	if (elem % 2 == 0) {
		r += elem;
	}
}

for (let elem of ar) { 
	sumqua += elem ** 2;
}

for (let elem of ar) {
	prod *= elem;
}

console.log(resul);
console.log(r);
console.log(sumqua);
console.log(prod);


let st = '';

for (let i = 1; i <=5; i++) {
	st += '-';
}

console.log(st);

let stt = '';

for (let i = 1; i <= 9; i++) {
	stt += i;
}

console.log(stt);

let sttr = '';

for (let i = 9; i >= 1; i--) {
	sttr += i;
}

console.log(sttr);

let sst = '-';

for (let i = 1; i <= 9; i++) {
	sst += i + '-';
}

console.log(sst);


for (let i = 10; i <= 1000; i++) {
	let srt = String(i); 
	
		console.log(srt[0]);
}

for (let i = 10; i <= 1000; i++) {
	let srt = String(i); 
	
		console.log(+srt[0] + +srt[1]);
}

for (let i = 10; i <= 1000; i++) {
	let srt = String(i); 
	
		if (srt[0] === '1') {
			console.log(srt);
		}
}

for (let i = 10; i <= 1000; i++) {
	let srt = String(i); 
	
		if (+srt[0] + +srt[1] == 5) {
			console.log(srt);
		}
}

let aaar = [1, 2, 3, 4, 5];
let sunm = 0;

for (let elem of aaar) 
	console.log(elem);

let tet = [1, 5, 4, 8, -1, 11, 0, 2, 5, 3, 7, 9];

for (let elem of tet) {
	if (elem == 0) {
		break;
	}
	console.log(elem);
}


for (let elem of tet) {
	if (elem < 0) {
		break;
	}

	sunm += elem;
}

console.log(sunm);

for (let i = 0; i < tet.length; i++) {
	if (tet[i] === 3) {
		console.log(i); 
		break;
	}
}

let ssum = 0;
let count = 0;

for (let i = 1; ssum <= 100; i++) {
	ssum += i;
	count++;
}

console.log(count);


for (let i = 1; i <= 100; i++) {
	if (i % 2 == 0) {
		console.log(i);
	} else {
		continue;
	}
}


for (let i = 1; i <= 9; i++) {
	for (let j = 1; j <= 3; j++) {
		document.write(i);
	}
}

for (let i = 1; i <= 3; i++) {
	for (let j = 1; j <= 3; j++) {
		document.write(i + '' + j + ' ');
	}
}


let rrr = [];

for (let i = 1; i <= 10; i++) {
	rrr.push(i);
}

console.log(rrr);

for (let i = 1; i <= 10; i++) {
	rrr.push('x');
}


console.log(rrr);



let tat = [1, -5, 4, 8, -1, 11, 0, 2, 5, -3, 7, -9];
let tut = [];

for (let elem of tat) {
	if (elem >= 0) {
		tut.push(elem);
	}
}

console.log(tut);

let art = [1, 2, 3, 4, 5];

for (let i = 0; i < art.length; i++) {
	art[i] = art[i] * art[i];
}

console.log(art);

for (let i = 0; i < art.length; i++) {
	art[i]--;
}

console.log(art);

for (let i = 0; i < art.length; i++) {
	art[i] += 10;
}

console.log(art);


let arr11 = ['a', 'b', 'c', 'd', 'e'];
let arr22 = [1, 2, 3, 4, 5];

let obbj = {};
let ooobj = {};

for (let i = 0; i <= 4; i++) {
	obbj[arr11[i]] = arr22[i];
}

console.log(obbj);

for (let key in obbj) {
	if (obbj[key] % 2 == 0) {
		ooobj[key] = obbj[key];
	}
}


console.log(ooobj);

let oboj = {};

for (let key in obbj) {
	oboj[obbj[key]] = key;
}


console.log(oboj);


let objjj = {x: 1, y: 2, z: 3};

for (let key in objjj) {
	objjj[key] = objjj[key] * objjj[key];
}

console.log(objjj);

for (let key in objjj) {
	objjj[key]++;
}

console.log(objjj);


let arur = ['a', 'b', 'c', 'd', 'e'];
let flag = false;

for (let elem of arur) {
	if (elem == 'e') {
		flag = true;
		break;
	}
}


if (flag) {
	console.log("+++");
} else {
	console.log("---");
}


let nim = 1;
let isPrime = true; 

if (nim < 2) {
	isPrime = false;
} else {
	for (let i = 2; i < nim; i++) {
		if (nim % i === 0) {
			isPrime = false; 
			break;
		}
	}
}

if (isPrime) {
	console.log('+++');
} else {
	console.log('---');
}


let arrb = [10, 20, 30, 40, 21, 32, 51];
let resum = 0;

for (let elem of arrb) {
	if (String(elem)[0] === '1' || String(elem)[0] === '2') {
		resum += elem;
	}
}

console.log(resum);


let odbj = {a: 10, b: 20, c: 30, d: 40, e: 50};
let sump = 0;

for (let key in odbj) {
	let value = odbj[key];                 
	let first = String(value)[0];      

	if (first === '1' || first === '2') {
		sump += value; 
	}
}

console.log(sump); 


console.log("-------------------------------------------------------------------------------------------------------------");




for (let i = 0; i <= 10; i++) {
	console.log(i);
}

for (let i = 10; i >= 0; i--) {
	console.log(i);
}

for (let i = 10; i >= 0; i--) {
	console.log(i);
}

let v = 0;

while (v <= 10) {
	console.log(v);
	v++;
}

let resi = 0;

for (let i = 1; i <= 10; i++) {
	resi += i;
}

console.log(resi);

let reis = 1;

for (let i = 1; i <= 10; i++) {
	reis *= i;
}

console.log(reis);


let arrur = ['1', '2', '3', '4', '5'];
let sumi = 0;

for (let elem of arr) {
	sumi += +elem;
}

console.log(sumi);


let sumun = 0;

for (let i = 0; i < arrur.length; i++) {
	sumun += i;
}

console.log(sumun);
 */









//практика циклы.

/*
for (let i = 1; i <= 100; i++) {
	console.log(i);
}

for (let i = 100; i >= 1; i--) {
	console.log(i);
}

for (let i = 1; i <= 100; i++) {
	if (i % 2 === 0) {
		console.log(i);
	}
}

let arr4 = [];
for (let i = 0; i < 10; i++) {
	arr4.push('x');
}
console.log(arr4);

let arr5 = [];
for (let i = 1; i <= 10; i++) {
	arr5.push(i);
}
console.log(arr5);

let arr6 = [-2, 3, 15, 7, 0, 9, 11];
for (let elem of arr6) {
	if (elem > 0 && elem < 10) {
		console.log(elem);
	}
}

let arr7 = [1, 2, 5, 8];
let found = false;
for (let elem of arr7) {
	if (elem === 5) {
		found = true;
		break;
	}
}
console.log(found ? 'есть' : 'нет');

let arr8 = [1, 2, 3, 4, 5];
let sum8 = 0;
for (let elem of arr8) {
	sum8 += elem;
}
console.log(sum8);

let arr9 = [1, 2, 3, 4, 5];
let sum9 = 0;
for (let elem of arr9) {
	sum9 += elem ** 2;
}
console.log(sum9);

let arr10 = [2, 4, 6];
let sum10 = 0;
for (let elem of arr10) {
	sum10 += elem;
}
console.log(sum10 / arr10.length);

let n = 5;
let fact = 1;
for (let i = 1; i <= n; i++) {
	fact *= i;
}
console.log(fact);

let arr12 = [];
for (let i = 10; i >= 1; i--) {
	arr12.push(i);
}
console.log(arr12);

let arr13 = [-3, 5, -1, 8, 0];
let sum13 = 0;
for (let elem of arr13) {
	if (elem > 0) {
		sum13 += elem;
	}
}
console.log(sum13);

let arr14 = [10, 20, 30, 50, 235, 3000];
for (let num of arr14) {
	let first = String(num)[0];
	if (first === '1' || first === '2' || first === '5') {
		console.log(num);
	}
}

let arr15 = [1, 2, 3, 4, 5];
for (let i = arr15.length - 1; i >= 0; i--) {
	console.log(arr15[i]);
}

let arr16 = [0, 2, 2, 5, 4];
for (let i = 0; i < arr16.length; i++) {
	if (arr16[i] === i) {
		console.log(arr16[i]);
	}
}

let arr17 = [1, 2, 3];
for (let elem of arr17) {
	document.write(elem + '<br>');
}

let arr18 = [1, 2, 3];
for (let elem of arr18) {
	document.write('<p>' + elem + '</p>');
}

let days19 = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
for (let i = 0; i < days19.length; i++) {
	if (i === 5 || i === 6) {
		document.write('<b>' + days19[i] + '</b><br>');
	} else {
		document.write(days19[i] + '<br>');
	}
}

let days20 = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];
let currentDay = 2;
for (let i = 0; i < days20.length; i++) {
	if (i === currentDay) {
		document.write('<i>' + days20[i] + '</i><br>');
	} else {
		document.write(days20[i] + '<br>');
	}
}

let obj21 = {
	employee1: 100,
	employee2: 200,
	employee3: 300,
	employee4: 400,
	employee5: 500,
	employee6: 600,
	employee7: 700,
};
for (let key in obj21) {
	obj21[key] = obj21[key] * 1.1;
}
console.log(obj21);

let obj22 = {
	employee1: 100,
	employee2: 200,
	employee3: 300,
	employee4: 400,
	employee5: 500,
	employee6: 600,
	employee7: 700,
};
for (let key in obj22) {
	if (obj22[key] <= 400) {
		obj22[key] *= 1.1;
	}
}
console.log(obj22);

let arr1_23 = [1, 2, 3, 4, 5];
let arr2_23 = [6, 7, 8, 9, 10];
let obj23 = {};
for (let i = 0; i < arr1_23.length; i++) {
	obj23[arr1_23[i]] = arr2_23[i];
}
console.log(obj23);

let obj24 = {1: 6, 2: 7, 3: 8, 4: 9, 5: 10};
let sumKeys = 0, sumVals = 0;
for (let key in obj24) {
	sumKeys += Number(key);
	sumVals += obj24[key];
}
console.log(sumKeys / sumVals);

let obj25 = {'a': 1, 'b': 2, 'c': 3, 'd': 4, 'e': 5};
let keyss = [], values = [];
for (let key in obj25) {
	keyss.push(key);
	values.push(obj25[key]);
}
console.log(keyss);
console.log(values);

let obj26 = {
	1: 125,
	2: 225,
	3: 128,
	4: 356,
	5: 145,
	6: 281,
	7: 452,
};
let result26 = [];
for (let key in obj26) {
	let first = String(obj26[key])[0];
	if (first === '1' || first === '2') {
		result26.push(obj26[key]);
	}
}
console.log(result26);

let arr27 = ['a', 'b', 'c', 'd', 'e'];
let obj27 = {};
for (let i = 0; i < arr27.length; i++) {
	obj27[i + 1] = arr27[i];
}
console.log(obj27);

let arr28 = ['a', 'b', 'c', 'd', 'e'];
let obj28 = {};
for (let i = 0; i < arr28.length; i++) {
	obj28[arr28[i]] = i + 1;
}
console.log(obj28);
*/

