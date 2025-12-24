"use strict";



//let num = String(123);
//console.log(num[0]);

//let a = 0;
//console.log(++a);


//let num = String(123);
//console.log(num.length);

//let a = 24 * 60 * 60;
//console.log(a);

//let num = 123;
//let str = String(num);
//console.log(str.length);

//let num = 123;
//let str = String(num);
//console.log(str[str.length - 1]);

//let num = 123;
//let str = String(num);
//console.log(str.length);

//let num = 123;
//let str = String(num);
//console.log(str[str.length - 1]);

//let a = '123';
//let b = '456';
//let s = Number(a) + Number(b);

//console.log(s);

//let aaa = 1;
//let bbb = 2;
//let ccc = 3;

//console.log(aaa + bbb + ccc);

/*
let a, b, c, d, e;
a = 1;
b = 2;
c = 3;
d = 4;
e = 5;

document.write(a + "<br>");
document.write(b + "<br>");
document.write(c + "<br>");
document.write(d + "<br>");
document.write(e + "<br>");

let num1 = 1;
let num2 = 2;
console.log('сумма: ' + (num1 + num2));

console.log(a + b + c);

let num = '123';
let sum = +num[0] + +num[1] + +num[2];
console.log(sum);
*/



/*
let age;
age = prompt("Укажите ваш возраст");
alert("Отлично. Ваш возраст: " + age);

let num = prompt("Введите сторону квадрата");

alert("Площадь квадрата = " + Number(num ** 2));

let num1, num2;
num1 = prompt("Введите первую сторону прямоугольника");
num2 = prompt("Введите вторую сторону прямоугольника");

alert("Периметр прямоугольника = " + (Number(num1) + Number(num2)) * 2);
*/

/*
let a, b, c;
a = String(12345);
alert(a[4] + a[3] + a[2] + a[1] + a[0]);

let num1 = 3;
num1++;
let num2 = num1--;
alert(num1++);
alert(--num2);

alert((0.1 * 0.2).toFixed(10));
alert(0.3 - 0.1);
*/




/*
let weekDays = {
    1: "Monday", 
    2: "Tuesday", 
    3: "Wednesday", 
    4: "Thursday", 
    5: "Friday", 
    6: "Saturday", 
    7: "Sunday"};

 //alert(weekDays[1])
 //alert(weekDays[2])
 //alert(weekDays[3])
 //alert(weekDays[4])
 //alert(weekDays[5])
 //alert(weekDays[6])
 //alert(weekDays[7])


 let months = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December"
};

console.log(months);



let user = {
    name: "John",
    surname: "Wick",
    patronymic: "Kastrofov"
};


//alert(user["name"] + " " + user["surname"] + " " + user["patronymic"])
//console.log(user["name"] + " " + user["surname"] + " " + user["patronymic"])


let date = {
    year: 2025,
    month: 10,
    day: 7
};

console.log(date.year + "-" + date.month + "-" + date.day)


let obj = {
	'1a': 1,
	  b2: 2,
	'с-с': 3,
	'd 4': 4,
	  e5: 5
};

console.log(obj["1a"]);
console.log(obj.b2);
console.log(obj["с-с"]);
console.log(obj["d 4"]);
console.log(obj.e5);

let quadro = {
    x: 1, 
    y: 2, 
    z: 3
};

quadro.x **= 2;
quadro.y **= 2;
quadro.z **= 2;

console.log(quadro.x + " " + quadro.y + " " + quadro.z);

let a = {};

a.a = 1;
a.b = 2;
a.c = 3;

console.log(a)


let keys = "x";
let b = {[keys]: 1, y: 2, z: 3};
//let keys = Object.keys(b).length;

//console.log(keys);

console.log(b)
console.log( typeof {x: 1, y: 2, z: 3} );
console.log( typeof {} );

let c = {x: 1, y: 2, z: 3};
console.log( typeof c );

console.log( typeof c['x'] );


const arr = [1, 2, 3, 4, 5];
const res = arr[1] + arr[2];

console.log(res);


let obj1 = {x: 1, y: 2, z: 3};
console.log(obj1.x);

let obj2 = {x: 1, y: 2, z: 3};
let key = 'x';

console.log(obj2[key]);

let obj3 = {x: 1, y: 2, z: 3};
let sum = obj3.x + obj3.y + obj3.z;

console.log(sum);


let obj4 = {x: 1, y: 2, z: 3};
console.log(Object.keys(obj4).length);

//Многомерность

let arrt = [
	['a', 'b', 'c'],
	['d', 'e', 'f'],
	['g', 'h', 'i'],
	['j', 'k', 'l'],
];

console.log(arrt[3][2] + arrt[1][1] + arrt[2][0] + arrt[0][0]); 

let arrt1 = [[1, 2], [3, 4], [5, 6]];

let sumi = arrt1[0][0] + arrt1[0][1] + arrt1[1][0] + arrt1[1][1] + arrt1[2][0] + arrt1[2][1];
console.log(sumi);


let arrt2 = [
	[
		[1, 2],
		[3, 4],
	],
	[
		[5, 6],
		[7, 8],
	],
];

let sumi1 = 
	arrt2[0][0][0] + 
	arrt2[0][0][1] + 
	arrt2[0][1][0] + 
	arrt2[0][1][1] + 
	arrt2[1][0][0] + 
	arrt2[1][0][1] + 
	arrt2[1][1][0] + 
	arrt2[1][1][1];  

console.log(sumi1);




let arrt3 = [[1, 2, 3, [4, 5, [6, 7]]], [8, [9, 10]]];

let sumi2 = 
	arrt3[0][0] +        
	arrt3[0][1] +        
	arrt3[0][2] +      
	arrt3[0][3][0] + 
	arrt3[0][3][1] + 
	arrt3[0][3][2][0] +
	arrt3[0][3][2][1] +
	arrt3[1][0] +
	arrt3[1][1][0] +
	arrt3[1][1][1];

console.log(sumi2);


let arrt4 = [[1, 2, 3], [4, 5], [6]];
let sumi3 = 0;

for (let subArr of arrt4) {
	for (let elem of subArr) {
		sumi3 += elem;
	}
}

console.log(sumi3);

let arrt5 = [[[1, 2], [3, 4]], [[5, 6], [7, 8]]];
let sumi4 = 0;

for (let subArr1 of arrt5) {
	for (let subArr2 of subArr1) {
		for (let elem of subArr2) {
			sumi4 += elem;
		}
	}
}

console.log(sumi4);


let sumi5 = 0;

for (let i = 0; i < arrt4.length; i++) {
	for (let j = 0; j < arrt4[i].length; j++) {
		sumi5 += arrt4[i][j];
	}
}

console.log(sumi5);


let sumi6 = 0;

for (let i = 0; i < arrt5.length; i++) {
	for (let j = 0; j < arrt5[i].length; j++) {
		for (let k = 0; k < arrt5[i][j].length; k++) {
			sumi6 += arrt5[i][j][k];
		}
	}
}

console.log(sumi6);


let arrt7 = [];

for (let i = 0; i < 3; i++) {
	arrt7[i] = [];
	for (let j = 0; j < 5; j++) {
		arrt7[i].push(j + 1);
	}
}

console.log(arrt7);

let arrt8 = [];

for (let i = 0; i < 3; i++) {
	arrt8[i] = [];
	for (let j = 0; j < 4; j++) {
		arrt8[i].push('x');
	}
}

console.log(arrt8);

let arrt9 = [];

for (let i = 0; i < 3; i++) {
	arrt9[i] = [];
	for (let j = 0; j < 2; j++) {
		arrt9[i][j] = [];
		for (let k = 0; k < 5; k++) {
			arrt9[i][j].push(k + 1);
		}
	}
}

console.log(arrt9);


let arrt10 = [];

for (let i = 0; i < 3; i++) {
	arrt10[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt10[i].push(j);
	}
}

console.log(arrt10);

let arrt11 = [];

for (let i = 0; i < 3; i++) {
	arrt11[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt11[i].push(j);
	}
}

console.log(arrt11);

let arrt12 = [];

for (let i = 0; i < 3; i++) {
	arrt12[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt12[i].push(j);
	}
}

console.log(arrt12);

let arrt13 = [];

for (let i = 0; i < 3; i++) {
	arrt13[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt13[i].push(j);
	}
}

console.log(arrt13);

let arrt14 = [];

for (let i = 0; i < 3; i++) {
	arrt14[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt14[i].push(j);
	}
}

console.log(arrt14);

let arrt15 = [];

for (let i = 0; i < 3; i++) {
	arrt15[i] = [];
	for (let j = 1; j <= 5; j++) {
		arrt15[i].push(j);
	}
}

console.log(arrt15);



let arrt16 = [];
let k16 = 1;
for (let i = 0; i < 4; i++) {
	arrt16[i] = [];
	for (let j = 0; j < 2; j++) {
		arrt16[i].push(k16++);
	}
}
console.log(arrt16);

let arrt17 = [];
let k17 = 2;
for (let i = 0; i < 4; i++) {
	arrt17[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt17[i].push(k17);
		k17 += 2;
	}
}
console.log(arrt17);

let arrt18 = [];
let k18 = 1;
for (let i = 0; i < 2; i++) {
	arrt18[i] = [];
	for (let j = 0; j < 2; j++) {
		arrt18[i][j] = [];
		for (let l = 0; l < 2; l++) {
			arrt18[i][j].push(k18++);
		}
	}
}
console.log(arrt18);

let arrt19 = [];
let k19 = 1;
for (let i = 0; i < 3; i++) {
	arrt19[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt19[i][j] = k19;
		k19++;
	}
}
console.log(arrt19);

let arrt20 = [];
let k20 = 1;
for (let i = 0; i < 3; i++) {
	arrt20[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt20[i][j] = k20;
		k20++;
	}
}
console.log(arrt20);

let arrt21 = [];
let k21 = 1;
for (let i = 0; i < 3; i++) {
	arrt21[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt21[i][j] = k21;
		k21++;
	}
}
console.log(arrt21);

let arrt22 = [];
let k22 = 1;
for (let i = 0; i < 3; i++) {
	arrt22[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt22[i][j] = k22;
		k22++;
	}
}
console.log(arrt22);

let arrt23 = [];
let k23 = 1;
for (let i = 0; i < 3; i++) {
	arrt23[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt23[i][j] = k23;
		k23++;
	}
}
console.log(arrt23);

let arrt24 = [];
let k24 = 1;
for (let i = 0; i < 3; i++) {
	arrt24[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt24[i][j] = k24;
		k24++;
	}
}
console.log(arrt24);

let arrt25 = [];
let k25 = 1;
for (let i = 0; i < 3; i++) {
	arrt25[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt25[i][j] = k25;
		k25++;
	}
}
console.log(arrt25);

let arrt26 = [];
let k26 = 1;
for (let i = 0; i < 3; i++) {
	arrt26[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt26[i][j] = k26++;
	}
}
console.log(arrt26);

let arrt27 = [];
let k27 = 1;
for (let i = 0; i < 3; i++) {
	arrt27[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt27[i][j] = k27;
		k27++;
	}
}
console.log(arrt27);

let arrt28 = [];
let k28 = 1;
for (let i = 0; i < 3; i++) {
	arrt28[i] = [];
	for (let j = 0; j < 3; j++) {
		arrt28[i][j] = k28;
		k28++;
	}
}
console.log(arrt28);



let obj5 = {
	key1: {
		key1: 1,
		key2: 2,
		key3: 3,
	},
	key2: {
		key1: 4,
		key2: 5,
		key3: 6,
	},
	key3: {
		key1: 7,
		key2: 8,
		key3: 9,
	},
};

let sum1 = 0;
for (let keyA in obj1) {
	for (let keyB in obj1[keyA]) {
		sum1 += obj1[keyA][keyB];
	}
}
console.log(sum1);

let obj6 = {
	1: {
		1: 'b1',
		2: 'b2',
		3: 'b3',
	},
	2: {
		1: 'c1',
		2: 'c2',
		3: 'c3',
	},
	3: {
		1: 'd1',
		2: 'd2',
		3: 'd3',
	},
};

console.log(obj6[1][2]);
console.log(obj6[2][1]);

let obj7 = {
	key1: {
		a: 1, b: 2, c: {
			d: 3,
			e: 4,
		}, f: 5,
	},
	key2: {
		g: 6, h: 7,
	},
};

let sum3 = obj7.key1.a + obj7.key1.b + obj7.key1.c.d + obj7.key1.c.e + obj7.key1.f + obj7.key2.g + obj7.key2.h;
console.log(sum3);

let obj8 = {
	1: {
		1: 11,
		2: 12,
		3: 13,
	},
	2: {
		1: 21,
		2: 22,
		3: 23,
	},
	3: {
		1: 24,
		2: 25,
		3: 26,
	},
};

let sum18 = 0;
for (let key1 in obj8) {
	for (let key2 in obj8[key1]) {
		sum18 += obj8[key1][key2];
	}
}
console.log(sum18);

let obj9 = {
	1: {
		1: {
			1: 111,
			2: 112,
			3: 113,
		},
		2: {
			1: 121,
			2: 122,
			3: 123,
		},
	},
	2: {
		1: {
			1: 211,
			2: 212,
			3: 213,
		},
		2: {
			1: 221,
			2: 222,
			3: 223,
		},
	},
	3: {
		1: {
			1: 311,
			2: 312,
			3: 313,
		},
		2: {
			1: 321,
			2: 322,
			3: 323,
		},
	},
};

let sum19 = 0;
for (let key1 in obj9) {
	for (let key2 in obj9[key1]) {
		for (let key3 in obj9[key1][key2]) {
			sum19 += obj9[key1][key2][key3];
		}
	}
}
console.log(sum19);

let students = {
	'group1': ['name11', 'name12', 'name13'],
	'group2': ['name21', 'name22', 'name23'],
	'group3': ['name31', 'name32', 'name33'],
};

console.log(students['group3'][0]);



let data1 = {
	1: [
		'data11',
		'data12',
		'data13',
	],
	2: [
		'data21',
		'data22',
		'data23',
	],
	3: [
		'data31',
		'data32',
		'data33',
	],
	4: [
		'data41',
		'data42',
		'data43',
	],
};

for (let key in data1) {
	for (let item of data1[key]) {
		console.log(item);
	}
}

let data2 = [
	{
		1: 'data11',
		2: 'data12',
		3: 'data13',
	},
	{
		1: 'data21',
		2: 'data22',
		3: 'data33',
	},
	{
		1: 'data31',
		2: 'data32',
		3: 'data33',
	},
];

for (let obj of data2) {
	for (let key in obj) {
		console.log(obj[key]);
	}
}

let data3 = [
	{
		1: [
			'data111',
			'data112',
			'data113',
		],
		2: [
			'data121',
			'data122',
			'data123',
		],
	},
	{
		1: [
			'data211',
			'data212',
			'data213',
		],
		2: [
			'data221',
			'data222',
			'data223',
		],
	},
	{
		1: [
			'data411',
			'data412',
			'data413',
		],
		2: [
			'data421',
			'data422',
			'data423',
		],
	},
];

for (let obj of data3) {
	for (let key in obj) {
		for (let item of obj[key]) {
			console.log(item);
		}
	}
}


let employees1 = [
	{
		name: 'name1',
		salary: 300,
	},
	{
		name: 'name2',
		salary: 400,
	},
	{
		name: 'name3',
		salary: 500,
	},
];

for (let employee of employees1) {
	console.log(employee.name + ' - ' + employee.salary);
}

let employees2 = [
	{
		name: 'name1',
		salary: 300,
	},
	{
		name: 'name2',
		salary: 400,
	},
	{
		name: 'name3',
		salary: 500,
	},
];

let sum20 = 0;
for (let employee of employees2) {
	sum20 += employee.salary;
}
console.log(sum20);

let employees3 = [
	{
		name: 'name1',
		salary: 300,
		age: 28,
	},
	{
		name: 'name2',
		salary: 400,
		age: 29,
	},
	{
		name: 'name3',
		salary: 500,
		age: 30,
	},
	{
		name: 'name4',
		salary: 600,
		age: 31,
	},
	{
		name: 'name5',
		salary: 700,
		age: 32,
	},
];

let sum11 = 0;
for (let employee of employees3) {
	if (employee.age >= 30) {
		sum11 += employee.salary;
	}
}
console.log(sum11);

let affairs = {
	'2018': {
		11: {
			29: ['name111', 'name112', 'name113'],
			30: ['name121', 'name122', 'name123'],
		},
		12: {
			30: ['name211', 'name212', 'name213'],
			31: ['name221', 'name222', 'name223'],
		},
	},
	'2019': {
		12: {
			29: ['name311', 'name312', 'name313'],
			30: ['name321', 'name322', 'name323'],
			31: ['name331', 'name332', 'name333'],
		}
	},
};

let year = '2019';
let month = 12;
let day = 30;

console.log(affairs[year][month][day]);

let obj10 = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
};

let key1_10 = 'key2';
let key2_10 = 'key4';
console.log(obj10[key1_10][key2_10]);

let obj11 = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
};

let key1_11 = 'key2';
let key2_11 = 'key4';
console.log(obj11[key1_11][key2_11]);

let obj12 = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
};

let key1_12 = 'key2';
let key2_12 = 'key4';
console.log(obj12[key1_12][key2_12]);

let obj13 = {
	key1: {
		key2: '12',
		key3: '13',
	},
	key2: {
		key4: '24',
		key5: '25',
	},
};

let key1_13 = 'key2';
let key2_13 = 'key4';
console.log(obj13[key1_13][key2_13]);


let employees = [
	{
		name: 'name1',
		salary: 300,
		age: 28,
	},
	{
		name: 'name2',
		salary: 400,
		age: 29,
	},
	{
		name: 'name3',
		salary: 500,
		age: 30,
	},
];

employees.push({
	name: 'name4',
	salary: 600,
	age: 31,
});

let affairs5 = {
	'2019-12-28': ['data11', 'data12', 'data13'],
	'2019-12-29': ['data21', 'data22', 'data23'],
	'2019-12-30': ['data31', 'data32', 'data33'],
};

affairs5['2019-12-29'].push('data24');

affairs5['2019-12-31'] = [];
affairs5['2019-12-31'].push('data41');
affairs5['2019-12-31'].push('data42');

let students6 = {
	'group1': {
		'subgroup11': ['student111', 'student112', 'student113'],
		'subgroup12': ['student121', 'student122', 'student123'],
	},
	'group2': {
		'subgroup21': ['student211', 'student212', 'student213'],
		'subgroup22': ['student221', 'student222', 'student223'],
	},
	'group3': {
		'subgroup31': ['student311', 'student312', 'student313'],
		'subgroup32': ['student321', 'student322', 'student323'],
	},
};

students6['group1']['subgroup11'].push('student114');

students6['group1']['subgroup13'] = [];

students6['group4'] = {};
students6['group4']['subgroup41'] = [];
students6['group4']['subgroup41'].push('student411');
students6['group4']['subgroup41'].push('student412');
*/
 