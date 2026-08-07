const myLibrary = [];
   

function Book(title, author, pages, isRead) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
}

Book.prototype.toggleRead=function(){
    this.isRead=!this.isRead;
}

function addBookToLibrary(title, author, pages, isRead) {
    const newBook= new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
}

const bookList=document.querySelector('.book-list');

function displayBooks(){
    bookList.innerHTML='';

    myLibrary.forEach(book=>{
        const card=document.createElement("div");
        card.classList.add("book");
        card.innerHTML=`
        <div class="bookInfo">
        <h3>"${book.title}"</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages}</p>
        <p>Status: ${book.isRead ? "read" : "unread"}</p>
        </div>
        `;
        const readButton=document.createElement("button");
        readButton.textContent=book.isRead ? "Mark as unread" : "Mark as read";
        readButton.addEventListener("click",()=>{
            book.toggleRead();
            displayBooks();
        })

        const deleteButton=document.createElement("button");
        deleteButton.textContent="Delete";
        deleteButton.addEventListener("click",()=>{
            const index=myLibrary.findIndex(item=>item.id===book.id);
            if(index!==-1){
                myLibrary.splice(index,1);
            }
            displayBooks();
        })

        const buttons=document.createElement("div");
        buttons.classList.add("buttons");
        buttons.appendChild(readButton);
        buttons.appendChild(deleteButton);
        card.appendChild(buttons);
        bookList.appendChild(card);
    })
}

let form=document.querySelector("#book-form");
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const titleInput=document.querySelector('#title');
    const authorInput=document.querySelector('#author');
    const pagesInput=document.querySelector('#pages');
    const isReadInput=document.querySelector('#isRead');

    addBookToLibrary(titleInput.value, authorInput.value, pagesInput.value, isReadInput.checked);
    displayBooks();
    form.reset();
})

addBookToLibrary("Harry Potter and the Philosopher's Stone", "J. K. Rowling", 223, true);
addBookToLibrary("The Hobbit", "J. R. R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("The Little Prince", "Antoine de Saint-Exupéry", 96, true);
addBookToLibrary("The Lord of the Rings", "J. R. R. Tolkien", 1178, false);
addBookToLibrary("Dune", "Frank Herbert", 688, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 336, false);
addBookToLibrary("The Catcher in the Rye", "J. D. Salinger", 277, true);
addBookToLibrary("Pride and Prejudice", "Jane Austen", 432, false);
addBookToLibrary("The Alchemist", "Paulo Coelho", 208, true);

displayBooks();