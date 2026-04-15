const input = document.getElementById("input");
const chatBox = document.getElementById("chatBox");

// Enter key
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function sendMessage() {
    let text = input.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    input.value = "";

    let botMsg = addMessage("⏳ Thinking...", "bot");

    setTimeout(() => {
        botMsg.innerText = getAnswer(text.toLowerCase());
    }, 800);
}

function addMessage(text, type) {
    let msg = document.createElement("div");
    msg.className = "message " + type;
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg;
}

// Menu click
function ask(q) {
    input.value = q;
    sendMessage();
}

// Toggle main menu
function toggleMenu() {
    let menu = document.getElementById("menuBox");
    menu.style.display = (menu.style.display === "none") ? "block" : "none";
}

// Toggle submenu
function toggleSubMenu(id) {
    let menu = document.getElementById(id);
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

// Answers
function getAnswer(q) {

    // 🔍 SEARCHING
    if (q.includes("binary search")) {
        return `📘 Binary Search

👉 Definition:
Binary search is used to find an element in a sorted array efficiently.

👉 Steps:
1. Find middle element
2. Compare with target
3. If equal → found
4. If smaller → search left
5. If larger → search right

👉 Example:
Array: [1,3,5,7,9]
Search 7 → mid=5 → go right → found

👉 Time Complexity:
O(log n)

👉 Why efficient?
It reduces search space by half each step.`;
    }

    else if (q.includes("linear search")) {
        return `📘 Linear Search

👉 Definition:
Search element one by one from start to end.

👉 Steps:
- Compare each element
- Stop when found

👉 Example:
[2,4,6,8], search 6 → check 2→4→6 ✔

👉 Time Complexity:
O(n)

👉 Use case:
Works for unsorted arrays.`;
    }

    // 📊 ARRAY
    else if (q.includes("array")) {
        return `📘 Array

👉 Definition:
Array is a collection of elements stored in contiguous memory.

👉 Features:
- Fixed size
- Index based access
- Fast retrieval (O(1))

👉 Example:
arr[0] = 10

👉 Use case:
Storing multiple values efficiently.`;
    }

    // 📚 STACK
    else if (q.includes("stack")) {
        return `📘 Stack

👉 Definition:
Stack follows LIFO (Last In First Out).

👉 Operations:
- push()
- pop()
- peek()

👉 Example:
Push 1,2,3 → Pop removes 3

👉 Use case:
Undo operations, recursion`;
    }

    // 📚 QUEUE
    else if (q.includes("queue")) {
        return `📘 Queue

👉 Definition:
Queue follows FIFO (First In First Out).

👉 Operations:
- enqueue()
- dequeue()

👉 Example:
Add 1,2,3 → Remove → 1 removed

👉 Use case:
Task scheduling`;
    }

    // 🔁 LOOPS
    else if (q.includes("for loop")) {
        return `📘 For Loop

👉 Used when iterations are known

👉 Syntax:
for(initialization; condition; update){
   // code
}

👉 Example:
for(int i=0;i<5;i++){
   printf("%d", i);
}

👉 Use case:
Counting loops`;
    }

    else if (q.includes("while loop")) {
        return `📘 While Loop

👉 Runs while condition is true

👉 Syntax:
while(condition){
   // code
}

👉 Use case:
Unknown number of iterations`;
    }

    else if (q.includes("do while")) {
        return `📘 Do-While Loop

👉 Executes at least once

👉 Syntax:
do{
   // code
}while(condition);`;
    }

    // 💻 PROGRAMMING
    else if (q.includes("c language")) {
        return `📘 C Language

👉 Type:
Procedural programming language

👉 Features:
- Fast
- Low-level access
- Used in OS development

👉 Example:
#include<stdio.h>
int main(){
   printf("Hello");
}`;
    }

    else if (q.includes("java")) {
        return `📘 Java

👉 Type:
Object-Oriented Language

👉 Features:
- Platform independent
- Secure
- Used in apps/web

👉 Example:
class Main{
   public static void main(String[] args){
      System.out.println("Hello");
   }
}`;
    }

    else if (q.includes("javascript")) {
        return `📘 JavaScript

👉 Used for:
Web development (frontend + backend)

👉 Features:
- Dynamic
- Event-based

👉 Example:
console.log("Hello");`;
    }

    // ⏱ COMPLEXITY
    else if (q.includes("time complexity")) {
        return `📘 Time Complexity

👉 Definition:
Measures how algorithm runtime increases with input size.

👉 Types:
- O(1) → constant
- O(n) → linear
- O(log n) → logarithmic

👉 Example:
Loop → O(n)
Binary Search → O(log n)

👉 Importance:
Helps choose efficient algorithms.`;
    }

    // 🗄 SQL
    else if (q.includes("sql")) {
        return `📘 SQL

👉 Definition:
SQL is used to manage databases.

👉 Commands:
- SELECT
- INSERT
- UPDATE
- DELETE

👉 Example:
SELECT * FROM students;

👉 Use case:
Backend data handling`;
    }

    // 🤖 FALLBACK
    else {
        return generateSmartAnswer(q);
    }
}
// fallback
function generateSmartAnswer(q) {
    let responses = [
        "Try breaking the problem into smaller steps.",
        "Think about input and output clearly.",
        "This relates to logic and problem solving.",
        "Try connecting with known algorithms."
    ];

    return "🤖 " + responses[Math.floor(Math.random() * responses.length)];
}