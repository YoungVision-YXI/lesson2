//חלק ב

//ב1
const book = {title:"מבוך הבדולח", author:"מיה קינן", pages: 320, price: 55 };
console.log(`${book.author} - ${book.pages}`); 
book.inStock= true

book.price =70

//ב2
function bookCard(b){ 
      return `<div style="border:2px solid #333">
          <h3>${b.title}</h3>
           <p> ${b.author}</p>
          <p> ${b.pages}</p>
          <p>${b.price}ש"ח</p>
  </div>`;
}

document.body.innerHTML = bookCard(book);

//ב3
function createBook(title, author, pages, price = 50){ 
    return { title, author, pages, price };


}

const book2 = createBook("המרגל","יונה ספיר", 410);

function renderBooks() {
document.body.innerHTML = `
<div style="display:flex;">
    ${bookCard(book)}
    ${bookCard(book2)}
     <button onclick="giveDiscount()">הנחה</button>
  </div>
`;
}
renderBooks();
//ב4
function discount(b, percent) {
  b.price = b.price * (1 - percent / 100);
}

function giveDiscount() {
  discount(book, 20);
  renderBooks();
}

function addOne(n) {
  return n + 1;
}

let x = 5;
addOne(x);
