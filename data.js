/*
 * The starter deck: everyday Vietnamese words and phrases.
 * Each card: { id, vi (Vietnamese), en (English), category }
 */
const STARTER_DECK = [
  // Greetings & Phrases
  { id: 'g1', vi: 'Xin chào', en: 'Hello', category: 'Greetings' },
  { id: 'g2', vi: 'Cảm ơn', en: 'Thank you', category: 'Greetings' },
  { id: 'g3', vi: 'Không có gì', en: "You're welcome", category: 'Greetings' },
  { id: 'g4', vi: 'Xin lỗi', en: 'Sorry / Excuse me', category: 'Greetings' },
  { id: 'g5', vi: 'Tạm biệt', en: 'Goodbye', category: 'Greetings' },
  { id: 'g6', vi: 'Hẹn gặp lại', en: 'See you again', category: 'Greetings' },
  { id: 'g7', vi: 'Vâng', en: 'Yes (polite)', category: 'Greetings' },
  { id: 'g8', vi: 'Không', en: 'No', category: 'Greetings' },
  { id: 'g9', vi: 'Bạn khỏe không?', en: 'How are you?', category: 'Greetings' },
  { id: 'g10', vi: 'Tôi khỏe', en: "I'm fine", category: 'Greetings' },
  { id: 'g11', vi: 'Tên bạn là gì?', en: "What's your name?", category: 'Greetings' },
  { id: 'g12', vi: 'Rất vui được gặp bạn', en: 'Nice to meet you', category: 'Greetings' },

  // Food & Drink
  { id: 'f1', vi: 'Phở', en: 'Pho (noodle soup)', category: 'Food & Drink' },
  { id: 'f2', vi: 'Cơm', en: 'Rice (cooked)', category: 'Food & Drink' },
  { id: 'f3', vi: 'Bánh mì', en: 'Bread / baguette sandwich', category: 'Food & Drink' },
  { id: 'f4', vi: 'Nước', en: 'Water', category: 'Food & Drink' },
  { id: 'f5', vi: 'Cà phê', en: 'Coffee', category: 'Food & Drink' },
  { id: 'f6', vi: 'Trà', en: 'Tea', category: 'Food & Drink' },
  { id: 'f7', vi: 'Gà', en: 'Chicken', category: 'Food & Drink' },
  { id: 'f8', vi: 'Bò', en: 'Beef', category: 'Food & Drink' },
  { id: 'f9', vi: 'Cá', en: 'Fish', category: 'Food & Drink' },
  { id: 'f10', vi: 'Rau', en: 'Vegetables', category: 'Food & Drink' },
  { id: 'f11', vi: 'Đói', en: 'Hungry', category: 'Food & Drink' },
  { id: 'f12', vi: 'Ngon quá!', en: 'So delicious!', category: 'Food & Drink' },

  // Family & People
  { id: 'p1', vi: 'Gia đình', en: 'Family', category: 'Family & People' },
  { id: 'p2', vi: 'Mẹ', en: 'Mother', category: 'Family & People' },
  { id: 'p3', vi: 'Bố', en: 'Father (Northern; "Ba" in the South)', category: 'Family & People' },
  { id: 'p4', vi: 'Anh', en: 'Older brother', category: 'Family & People' },
  { id: 'p5', vi: 'Chị', en: 'Older sister', category: 'Family & People' },
  { id: 'p6', vi: 'Em', en: 'Younger sibling', category: 'Family & People' },
  { id: 'p7', vi: 'Ông', en: 'Grandfather', category: 'Family & People' },
  { id: 'p8', vi: 'Bà', en: 'Grandmother', category: 'Family & People' },
  { id: 'p9', vi: 'Con', en: 'Child', category: 'Family & People' },
  { id: 'p10', vi: 'Bạn', en: 'Friend', category: 'Family & People' },

  // Numbers
  { id: 'n1', vi: 'Một', en: 'One (1)', category: 'Numbers' },
  { id: 'n2', vi: 'Hai', en: 'Two (2)', category: 'Numbers' },
  { id: 'n3', vi: 'Ba', en: 'Three (3)', category: 'Numbers' },
  { id: 'n4', vi: 'Bốn', en: 'Four (4)', category: 'Numbers' },
  { id: 'n5', vi: 'Năm', en: 'Five (5)', category: 'Numbers' },
  { id: 'n6', vi: 'Sáu', en: 'Six (6)', category: 'Numbers' },
  { id: 'n7', vi: 'Bảy', en: 'Seven (7)', category: 'Numbers' },
  { id: 'n8', vi: 'Tám', en: 'Eight (8)', category: 'Numbers' },
  { id: 'n9', vi: 'Chín', en: 'Nine (9)', category: 'Numbers' },
  { id: 'n10', vi: 'Mười', en: 'Ten (10)', category: 'Numbers' },

  // Everyday
  { id: 'e1', vi: 'Nhà', en: 'House / home', category: 'Everyday' },
  { id: 'e2', vi: 'Trường học', en: 'School', category: 'Everyday' },
  { id: 'e3', vi: 'Sách', en: 'Book', category: 'Everyday' },
  { id: 'e4', vi: 'Điện thoại', en: 'Phone', category: 'Everyday' },
  { id: 'e5', vi: 'Xe máy', en: 'Motorbike', category: 'Everyday' },
  { id: 'e6', vi: 'Tiền', en: 'Money', category: 'Everyday' },
  { id: 'e7', vi: 'Hôm nay', en: 'Today', category: 'Everyday' },
  { id: 'e8', vi: 'Ngày mai', en: 'Tomorrow', category: 'Everyday' },
  { id: 'e9', vi: 'Hôm qua', en: 'Yesterday', category: 'Everyday' },
  { id: 'e10', vi: 'Ở đâu?', en: 'Where?', category: 'Everyday' },
  { id: 'e11', vi: 'Bao nhiêu tiền?', en: 'How much does it cost?', category: 'Everyday' },
  { id: 'e12', vi: 'Đẹp', en: 'Beautiful', category: 'Everyday' },
];

if (typeof module !== 'undefined') module.exports = { STARTER_DECK };
