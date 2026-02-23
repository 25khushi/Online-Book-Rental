/* =========================================================
   BOOK-DETAILS.JS - 30 Books Database
========================================================= */

const books = {
    1: { title: "What is Mental Illness?", author: "Richard J. McNally", price: 5, minDays: 5, image: "Img/books/newArrival1.jpg", desc: "Understanding mental health conditions." },
    2: { title: "Raavan", author: "Amish Tripathi", price: 6, minDays: 5, image: "Img/books/newArrival2.jpg", desc: "Mythological fiction about the king of Lanka." },
    3: { title: "Life's Amazing Secrets", author: "Gaur Gopal Das", price: 4, minDays: 3, image: "Img/books/newArrival3.jpg", desc: "Practical wisdom for personal growth." },
    4: { title: "7 Seconds to Success", author: "Tom Connellan", price: 7, minDays: 5, image: "Img/books/newArrival4.jpg", desc: "Quick strategies for achieving success." },
    5: { title: "Pride and Prejudice", author: "Jane Austen", price: 8, minDays: 7, image: "Img/books/mostViewed1.png", desc: "Classic romance novel about love." },
    6: { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 9, minDays: 5, image: "Img/books/mostViewed2.png", desc: "Building wealth and financial literacy." },
    7: { title: "Black Orchid", author: "Neil Gaiman", price: 9, minDays: 5, image: "Img/books/mostViewed3.jpg", desc: "Dark graphic novel about identity." },
    8: { title: "It Ends With Us", author: "Colleen Hoover", price: 9, minDays: 5, image: "Img/books/mostViewed4.jpg", desc: "Story about love and difficult choices." },
    9: { title: "The Alchemist", author: "Paulo Coelho", price: 6, minDays: 5, image: "Img/books/fiction1.jpg", desc: "A magical story about following dreams." },
    10: { title: "Harry Potter", author: "J.K. Rowling", price: 8, minDays: 7, image: "Img/books/fiction2.jpg", desc: "The boy who lived - magical adventure." },
    11: { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 7, minDays: 5, image: "Img/books/fiction1.jpg", desc: "American dream and tragedy." },
    12: { title: "1984", author: "George Orwell", price: 6, minDays: 5, image: "Img/books/fiction2.jpg", desc: "Dystopian masterpiece." },
    13: { title: "Atomic Habits", author: "James Clear", price: 7, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Build better habits for success." },
    14: { title: "Sapiens", author: "Yuval Noah Harari", price: 9, minDays: 7, image: "Img/books/nonfiction2.jpg", desc: "Brief history of humankind." },
    15: { title: "Einstein Biography", author: "Walter Isaacson", price: 8, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Life story of the physicist." },
    16: { title: "Charlie & Chocolate Factory", author: "Roald Dahl", price: 4, minDays: 3, image: "Img/books/newArrival1.jpg", desc: "Magical chocolate adventure." },
    17: { title: "Diary of Wimpy Kid", author: "Jeff Kinney", price: 4, minDays: 3, image: "Img/books/newArrival2.jpg", desc: "Funny school adventures." },
    18: { title: "Gone Girl", author: "Gillian Flynn", price: 7, minDays: 5, image: "Img/books/mostViewed3.jpg", desc: "Psychological thriller." },
    19: { title: "The Da Vinci Code", author: "Dan Brown", price: 8, minDays: 5, image: "Img/books/mostViewed4.jpg", desc: "Mystery and conspiracy." },
    20: { title: "Brief History of Time", author: "Stephen Hawking", price: 8, minDays: 7, image: "Img/books/science1.jpg", desc: "Universe and physics explained." },
    21: { title: "Cosmos", author: "Carl Sagan", price: 7, minDays: 5, image: "Img/books/science2.jpg", desc: "Journey through the universe." },
    22: { title: "Zero to One", author: "Peter Thiel", price: 8, minDays: 5, image: "Img/books/mostViewed2.png", desc: "Startup and innovation guide." },
    23: { title: "Think and Grow Rich", author: "Napoleon Hill", price: 6, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Classic wealth mindset book." },
    24: { title: "Milk and Honey", author: "Rupi Kaur", price: 5, minDays: 3, image: "Img/books/newArrival3.jpg", desc: "Modern poetry collection." },
    25: { title: "The Sun and Her Flowers", author: "Rupi Kaur", price: 5, minDays: 3, image: "Img/books/newArrival4.jpg", desc: "Poetry about growth." },
    26: { title: "IT", author: "Stephen King", price: 9, minDays: 7, image: "Img/books/fiction1.jpg", desc: "Classic horror tale." },
    27: { title: "The Shining", author: "Stephen King", price: 8, minDays: 5, image: "Img/books/fiction2.jpg", desc: "Haunted hotel horror." },
    28: { title: "Eat Pray Love", author: "Elizabeth Gilbert", price: 6, minDays: 5, image: "Img/books/mostViewed1.png", desc: "Journey of self-discovery." },
    29: { title: "Salt Fat Acid Heat", author: "Samin Nosrat", price: 7, minDays: 5, image: "Img/books/nonfiction2.jpg", desc: "Elements of good cooking." },
    30: { title: "Open - Andre Agassi", author: "Andre Agassi", price: 7, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Tennis legend autobiography." }
};

const params = new URLSearchParams(window.location.search);
const bookId = params.get("id");

if (bookId && books[bookId]) {
    const book = books[bookId];
    let rentDays = book.minDays;

    const setElement = (id, value) => {
        const el = document.getElementById(id);
        if (el) el.innerText = value;
    };

    setElement("bookTitle", book.title);
    setElement("bookAuthor", "Author: " + book.author);
    setElement("bookPrice", `₹${book.price} / day`);
    setElement("bookDesc", book.desc);
    setElement("minDays", book.minDays);
    setElement("rentDays", rentDays);

    const bookImage = document.getElementById("bookImage");
    if (bookImage) bookImage.src = book.image;

    const minDaysWarning = document.getElementById("minDaysWarning");

    function updateTotal() {
        setElement("totalPrice", "₹" + (rentDays * book.price));
    }
    updateTotal();

    window.changeDays = function(val) {
        const newDays = rentDays + val;
        
        if (newDays < book.minDays) {
            if (minDaysWarning) {
                minDaysWarning.textContent = `⚠️ Minimum ${book.minDays} days required for this book`;
                minDaysWarning.style.display = "block";
            }
            return;
        }
        
        if (minDaysWarning) {
            minDaysWarning.style.display = "none";
        }
        
        rentDays = newDays;
        setElement("rentDays", rentDays);
        updateTotal();
    };

    window.rentBook = function() {
        if (rentDays < book.minDays) {
            alert(`Minimum ${book.minDays} days required for this book!`);
            return;
        }
        
        // Save book data to localStorage for checkout page
        const checkoutData = {
            id: bookId,
            title: book.title,
            author: book.author,
            price: book.price,
            days: rentDays,
            minDays: book.minDays,
            image: book.image,
            desc: book.desc
        };
        
        localStorage.setItem('checkoutBook', JSON.stringify(checkoutData));
        
        // Redirect to checkout
        window.location.href = "checkout.html";
    };
}

window.goToDetails = function(bookId) {
    window.location.href = `book-detail.html?id=${bookId}`;
};
