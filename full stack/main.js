/* =========================================================
   MAIN.JS - Book Rental
========================================================= */

// ================= BOOK DATABASE (30 Books) =================
const booksDatabase = {
    1: { title: "What is Mental Illness?", author: "Richard J. McNally", price: 5, minDays: 5, image: "Img/books/newArrival1.jpg", desc: "Understanding mental health conditions.", category: "Health" },
    2: { title: "Raavan", author: "Amish Tripathi", price: 6, minDays: 5, image: "Img/books/newArrival2.jpg", desc: "Mythological fiction about the king of Lanka.", category: "Mythology" },
    3: { title: "Life's Amazing Secrets", author: "Gaur Gopal Das", price: 4, minDays: 3, image: "Img/books/newArrival3.jpg", desc: "Practical wisdom for personal growth.", category: "Self-Help" },
    4: { title: "7 Seconds to Success", author: "Tom Connellan", price: 7, minDays: 5, image: "Img/books/newArrival4.jpg", desc: "Quick strategies for achieving success.", category: "Self-Help" },
    5: { title: "Pride and Prejudice", author: "Jane Austen", price: 8, minDays: 7, image: "Img/books/mostViewed1.png", desc: "Classic romance novel about love.", category: "Classic" },
    6: { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", price: 9, minDays: 5, image: "Img/books/mostViewed2.png", desc: "Building wealth and financial literacy.", category: "Finance" },
    7: { title: "Black Orchid", author: "Neil Gaiman", price: 9, minDays: 5, image: "Img/books/mostViewed3.jpg", desc: "Dark graphic novel about identity.", category: "Comics" },
    8: { title: "It Ends With Us", author: "Colleen Hoover", price: 9, minDays: 5, image: "Img/books/mostViewed4.jpg", desc: "Story about love and difficult choices.", category: "Romance" },
    9: { title: "The Alchemist", author: "Paulo Coelho", price: 6, minDays: 5, image: "Img/books/fiction1.jpg", desc: "A magical story about following dreams.", category: "Fiction" },
    10: { title: "Harry Potter", author: "J.K. Rowling", price: 8, minDays: 7, image: "Img/books/fiction2.jpg", desc: "The boy who lived - magical adventure.", category: "Fantasy" },
    11: { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 7, minDays: 5, image: "Img/books/fiction1.jpg", desc: "American dream and tragedy.", category: "Classic" },
    12: { title: "1984", author: "George Orwell", price: 6, minDays: 5, image: "Img/books/fiction2.jpg", desc: "Dystopian masterpiece.", category: "Classic" },
    13: { title: "Atomic Habits", author: "James Clear", price: 7, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Build better habits for success.", category: "Self-Help" },
    14: { title: "Sapiens", author: "Yuval Noah Harari", price: 9, minDays: 7, image: "Img/books/nonfiction2.jpg", desc: "Brief history of humankind.", category: "History" },
    15: { title: "Einstein Biography", author: "Walter Isaacson", price: 8, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Life story of the physicist.", category: "Biography" },
    16: { title: "Charlie & Chocolate Factory", author: "Roald Dahl", price: 4, minDays: 3, image: "Img/books/newArrival1.jpg", desc: "Magical chocolate adventure.", category: "Children" },
    17: { title: "Diary of Wimpy Kid", author: "Jeff Kinney", price: 4, minDays: 3, image: "Img/books/newArrival2.jpg", desc: "Funny school adventures.", category: "Children" },
    18: { title: "Gone Girl", author: "Gillian Flynn", price: 7, minDays: 5, image: "Img/books/mostViewed3.jpg", desc: "Psychological thriller.", category: "Thriller" },
    19: { title: "The Da Vinci Code", author: "Dan Brown", price: 8, minDays: 5, image: "Img/books/mostViewed4.jpg", desc: "Mystery and conspiracy.", category: "Thriller" },
    20: { title: "Brief History of Time", author: "Stephen Hawking", price: 8, minDays: 7, image: "Img/books/science1.jpg", desc: "Universe and physics explained.", category: "Science" },
    21: { title: "Cosmos", author: "Carl Sagan", price: 7, minDays: 5, image: "Img/books/science2.jpg", desc: "Journey through the universe.", category: "Science" },
    22: { title: "Zero to One", author: "Peter Thiel", price: 8, minDays: 5, image: "Img/books/mostViewed2.png", desc: "Startup and innovation guide.", category: "Business" },
    23: { title: "Think and Grow Rich", author: "Napoleon Hill", price: 6, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Classic wealth mindset book.", category: "Business" },
    24: { title: "Milk and Honey", author: "Rupi Kaur", price: 5, minDays: 3, image: "Img/books/newArrival3.jpg", desc: "Modern poetry collection.", category: "Poetry" },
    25: { title: "The Sun and Her Flowers", author: "Rupi Kaur", price: 5, minDays: 3, image: "Img/books/newArrival4.jpg", desc: "Poetry about growth.", category: "Poetry" },
    26: { title: "IT", author: "Stephen King", price: 9, minDays: 7, image: "Img/books/fiction1.jpg", desc: "Classic horror tale.", category: "Horror" },
    27: { title: "The Shining", author: "Stephen King", price: 8, minDays: 5, image: "Img/books/fiction2.jpg", desc: "Haunted hotel horror.", category: "Horror" },
    28: { title: "Eat Pray Love", author: "Elizabeth Gilbert", price: 6, minDays: 5, image: "Img/books/mostViewed1.png", desc: "Journey of self-discovery.", category: "Travel" },
    29: { title: "Salt Fat Acid Heat", author: "Samin Nosrat", price: 7, minDays: 5, image: "Img/books/nonfiction2.jpg", desc: "Elements of good cooking.", category: "Cooking" },
    30: { title: "Open - Andre Agassi", author: "Andre Agassi", price: 7, minDays: 5, image: "Img/books/nonfiction1.jpg", desc: "Tennis legend autobiography.", category: "Sports" }
};

// ================= VALIDATION UTILITIES =================
const Validator = {
    isValidEmail: (email) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email),
    isValidMobile: (mobile) => /^\d{10}$/.test(mobile),
    isValidName: (name) => /^[a-zA-Z\s]{3,}$/.test(name),
    isValidPassword: (password) => password.length >= 6,
    isNotEmpty: (value) => value.trim() !== '',
    
    showError: (elementId, message) => {
        const el = document.getElementById(elementId);
        if (el) { el.textContent = message; el.style.display = 'block'; }
    },
    clearError: (elementId) => {
        const el = document.getElementById(elementId);
        if (el) { el.textContent = ''; el.style.display = 'none'; }
    }
};

// ================= LOGIN VALIDATION =================
function initLoginValidation() {
    const form = document.getElementById("loginForm");
    if (!form) return;

    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const errorMsg = document.getElementById("error-message");

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        errorMsg.textContent = "";

        if (!Validator.isNotEmpty(email.value)) {
            errorMsg.textContent = "Email is required";
            return;
        }
        if (!Validator.isValidEmail(email.value)) {
            errorMsg.textContent = "Please enter a valid email";
            return;
        }
        if (!Validator.isNotEmpty(password.value)) {
            errorMsg.textContent = "Password is required";
            return;
        }
        if (!Validator.isValidPassword(password.value)) {
            errorMsg.textContent = "Password must be at least 6 characters";
            return;
        }

        alert("Login successful!");
        window.location.href = "index.html";
    });
}

// ================= REGISTER VALIDATION =================
function initRegisterValidation() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", function(e) {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const password = document.getElementById("password").value;

        ["nameError", "emailError", "mobileError", "passwordError"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.textContent = "";
        });

        if (!Validator.isValidName(name)) {
            document.getElementById("nameError").textContent = "Name must be at least 3 characters";
            valid = false;
        }
        if (!Validator.isValidEmail(email)) {
            document.getElementById("emailError").textContent = "Enter valid email";
            valid = false;
        }
        if (!Validator.isValidMobile(mobile)) {
            document.getElementById("mobileError").textContent = "Enter 10-digit mobile number";
            valid = false;
        }
        if (!Validator.isValidPassword(password)) {
            document.getElementById("passwordError").textContent = "Password must be 6+ characters";
            valid = false;
        }

        if (valid) {
            alert("Registration successful!");
            window.location.href = "SignIn.html";
        }
    });
}

// ================= CHECKOUT VALIDATION =================
function initCheckoutValidation() {
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            } else {
                e.preventDefault();
                alert("Order placed successfully!");
                window.location.href = "ThankYou.html";
            }
            form.classList.add('was-validated');
        });
    });
}

// ================= SCROLL TO TOP =================
function initScrollToTop() {
    const btn = document.getElementById('ScrollUpBtn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 200 ? "flex" : "none";
        btn.style.alignItems = "center";
        btn.style.justifyContent = "center";
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ================= NAVBAR SCROLL =================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ================= TYPING EFFECT =================
function startTypingEffect() {
    const typeText = document.getElementById('typeText');
    if (!typeText) return;

    const messages = ["Welcome to Book Rental!", "Read More, Spend Less!", "Your Next Adventure Awaits!"];
    let msgIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const msg = messages[msgIndex];
        typeText.textContent = isDeleting ? msg.substring(0, charIndex - 1) : msg.substring(0, charIndex + 1);
        charIndex += isDeleting ? -1 : 1;

        let speed = isDeleting ? 40 : 80;
        if (!isDeleting && charIndex === msg.length) { speed = 2000; isDeleting = true; }
        else if (isDeleting && charIndex === 0) { isDeleting = false; msgIndex = (msgIndex + 1) % messages.length; speed = 400; }

        setTimeout(type, speed);
    }
    type();
}

// ================= BOOK DETAILS PAGE =================
function initBookDetails() {
    const params = new URLSearchParams(window.location.search);
    const bookId = params.get("id");
    if (!bookId || !booksDatabase[bookId]) return;

    const book = booksDatabase[bookId];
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

// ================= GO TO DETAILS =================
window.goToDetails = function(bookId) {
    window.location.href = `book-detail.html?id=${bookId}`;
};

// ================= INIT ALL =================
document.addEventListener('DOMContentLoaded', () => {
    initScrollToTop();
    initNavbarScroll();
    initLoginValidation();
    initRegisterValidation();
    initCheckoutValidation();
    initBookDetails();
    setTimeout(startTypingEffect, 500);
});
