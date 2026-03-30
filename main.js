// Foydalanuvchidan ism olish
const name = prompt("Ismingizni kiriting:");

// Harf olish
const letter = prompt("Bironta harf kiriting:");

// Katta-kichik harfni bir xil qilish
const lowerName = name.toLowerCase();
const lowerLetter = letter.toLowerCase();

// Tekshirish (if else)
if (lowerName.includes(lowerLetter)) {
    alert(`Ha, "${letter}" harfi "${name}" ismida ishtirok etgan`);
} else {
    alert(`Yo'q, "${letter}" harfi "${name}" ismida ishtirok etmagan`);
}