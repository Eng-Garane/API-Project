
async function getPosts() {

    const postsContainer = document.getElementById("posts");

    try {

        postsContainer.innerHTML = "Loading posts...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch posts");
        }

        const data = await response.json();

        console.log(data);

        postsContainer.innerHTML = "";

        data.forEach(post => {

            postsContainer.innerHTML += `
                <div>
                    <h3>${post.id}. ${post.title}</h3>
                    <p>${post.body}</p>
                    <p>User ID: ${post.userId}</p>
                    <hr>
                </div>
            `;

        });

    } catch (error) {

        postsContainer.innerHTML =
            "Error: " + error.message;

        console.log("Error:", error.message);

    }
}
