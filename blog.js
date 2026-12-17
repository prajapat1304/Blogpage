const titleInput = document.getElementById("blogTitle");

const contentInput = document.getElementById("blogContent");

const addButton = document.getElementById("addBlogBtn");

const blogContainer = document.getElementById("blogContainer");


// Load saved blogs

let blogs = JSON.parse(localStorage.getItem("myBlogs")) || [];


// Display blogs

function displayBlogs() {

    blogContainer.innerHTML = "";

    blogs.forEach((blog, index) => {

        const card = document.createElement("div");

        card.className = "blog-card";

        const date = new Date(blog.date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

        const dateElement = document.createElement("p");
        dateElement.className = "blog-date";
        dateElement.textContent =
            date + " | JOURNAL #" + String(index + 1).padStart(3, "0");

        const titleElement = document.createElement("h3");
        titleElement.textContent = blog.title;

        const contentElement = document.createElement("p");
        contentElement.className = "blog-text";
        contentElement.textContent = blog.content;

        const authorElement = document.createElement("p");
        authorElement.className = "blog-author";
        authorElement.textContent = "— Aditya";

        card.append(
            dateElement,
            titleElement,
            contentElement,
            authorElement
        );

        blogContainer.appendChild(card);

    });

}


// Add new blog

addButton.addEventListener("click", function() {

    const title = titleInput.value.trim();

    const content = contentInput.value.trim();

    if (title === "" || content === "") {

        alert("Please enter both title and journal content!");

        return;

    }


    const newBlog = {

        title: title,

        content: content,

        date: new Date().toISOString()

    };


    blogs.unshift(newBlog);


    localStorage.setItem("myBlogs", JSON.stringify(blogs));


    titleInput.value = "";

    contentInput.value = "";


    displayBlogs();

    alert("Your journal has been published!");

});


// Initial display

displayBlogs();