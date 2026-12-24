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
    <p>📏 ${b.price}ש"ח</p>
  </div>`;
}

document.body.innerHTML = bookCard(book);