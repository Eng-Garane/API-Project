
async function createPost() {

    const result = document.getElementById("result");

    try {

        result.innerHTML = "Creating post...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "My First Post",
                    body: "Learning JavaScript API",
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to create post");
        }

        const data = await response.json();

        console.log("Created Post:", data);

        result.innerHTML = `
            <h2>Post Created Successfully!</h2>
            <p><strong>ID:</strong> ${data.id}</p>
            <p><strong>Title:</strong> ${data.title}</p>
            <p><strong>Body:</strong> ${data.body}</p>
            <p><strong>User ID:</strong> ${data.userId}</p>
        `;

    } catch (error) {

        result.innerHTML = "Error: " + error.message;

        console.log("Error:", error.message);

    }
}
