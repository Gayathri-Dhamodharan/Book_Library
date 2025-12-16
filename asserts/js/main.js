const formEl = document.querySelector("form");

const lib = new Library();
const books = new Book();

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const bookTitle = document.getElementById("bookTitle").value.trim();
  const bookAuthor = document.getElementById("bookAuthor").value.trim();
  console.log(bookTitle + "++++++" + bookAuthor);

  if (bookTitle && bookAuthor) {
    const addBooks = new Book(bookTitle, bookAuthor);

    lib.addBook(addBooks);
    const getBook = lib.getBoooks();
    

    renderLibrary(getBook);
    //    remove the entered book details
    document.getElementById("bookTitle").value = " ";
    document.getElementById("bookAuthor").value = " ";

    console.log(getBook, "weffter");
    // document.getElementById("countOfBook").innerHTML = lib.bookCount();
  } else {
    console.log("the value is not entered");
  }
});

// function to mark book as been read
const markBookAsRead=(index)=>{
    lib.getBoooks()[index].markRead()
 renderLibrary(lib.getBoooks())
  document.getElementById("countOfBook").innerHTML = lib.bookCount();
}

// function to remove book
const removeBook =(index)=>{

 lib.removeBook(index)
 renderLibrary(lib.getBoooks())
 console.log("remove works");
  document.getElementById("countOfBook").innerHTML = lib.bookCount();
 
}



const renderLibrary = (book) => {
 
  const listOfBook = document.querySelector("#renderedLibrary");
  //   reset previous value
  listOfBook.innerHTML = " ";

  // list of books
  book.forEach((e,index) => {
    listOfBook.innerHTML += `<li class="font-semibold text-black flex justify-between items-center bg-red-50 p-4 rounded m-4">
        <div class="${
              e.isRead() ? "line-through" : " "

            }">
           ${e.getTitle()} by ${e.getAuthor()}
        </div>
        <div>
            <button class="bg-green-500 px-3 py-2 rounded text-white text-sm " onclick="markBookAsRead(${index})"
"}>Mark as read</button>
            <button class="bg-red-500 px-3 py-2 rounded text-white text-sm" onclick="removeBook(${index})">Remove</button>
        </div>
    </li>`;
  });
};

//   const bookTitleEl= document.getElementById('bookTitle')
//    const bookAuthorEl=document.getElementById('bookAuthor')

// console.log(bookTitleEl.value)
// console.log(bookAuthorEl.value)
// // const title = formEl.elements[0].value
// // const author = formEl.elements[1].value

// // console.log(title)
// // console.log(author)
