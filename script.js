 let books = ["The Great Gatsby", "Sons and lovers", "To kill a Mockingbird", "Pride and Prejudice"];

function booksDisplay(){
    const shelf = document.getElementById("currentShelf");
    if (books.length === 0) {
        shelf.innerHTML = "<p>There are no books on the shelf. </p>";
        return;
    }
    let html = '<span class="front"> Front of Shelf</span><br>';
    books.forEach((book, i) => {
        html += `${i + 1}. ${book}<br>`;
    });
    html += '<span class="front">End of Shelf</span>';
    shelf.innerHTML = html;
}
 
function addFront() {
    const input = document.getElementById("bookInput");
    const title = input.value.trim();
    if (!title) 
        return;
    console.log(books.unshift(title));
    input.value = "";
    console.log(booksDisplay());
}

function addEnd() {
    const input = document.getElementById("bookInput");
    const title = input.value.trim();
    if (!title) 
        return;
    console.log(books.push(title));
    input.value = "";
    console.log(booksDisplay());
}

function removeFront() {
    if (books.length === 0)
        return;
    console.log(books.shift());
    console.log(booksDisplay());
}

function removeEnd() {
    if (books.length === 0)
        return;
    console.log(books.pop());
    console.log(booksDisplay());
}
console.log(booksDisplay());




