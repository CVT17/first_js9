
const array1 = ["Первый", "Второй", "Третий", "Четвертый", "Пятый", "Шестой", "Седьмой", "Восьмой", "Девятый", "Десятый", "Одиннадцатый"];
document.getElementById('btnTask1').onclick = function() {
document.getElementById('resTask1').textContent = "5-й элемент: " + array1[4];
};

        
const array2 = [10, 15, 22, 33, 40, 57, 68, 71, 84, 99, 100, 102];
document.getElementById('btnTask2').onclick = function() {
let evens = [];
array2.forEach(function(num) {
if (num % 2 === 0) {
evens.push(num);
}
});
document.getElementById('resTask2').textContent = "Четные: " + evens;
};

        
const array3 = [1, 2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32];
document.getElementById('btnTask3').onclick = function() {
let odds = [];
array3.forEach(function(num) {
if (num % 2 !== 0) {
odds.push(num);
}
});
document.getElementById('resTask3').textContent = "Нечетные: " + odds;
};

        
const matrix = [
[1, 2, 3],
["Кот", "Пес", "Попугай"],
[10, 20, 30, 40, 50]
];
 document.getElementById('btnTask4').onclick = function() {
let output = "";
for (let i = 0; i < matrix.length; i++) {
let currentSubArray = matrix[i];
let reversed = [];
for (let j = currentSubArray.length - 1; j >= 0; j--) {
reversed.push(currentSubArray[j]);
}
output += "Строка " + (i + 1) + ": [" + reversed + "]<br>";
}
document.getElementById('resTask4').innerHTML = output;
};