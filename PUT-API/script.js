
async function updatePost() {

    const result = document.getElementById("result");

    try {

        result.innerHTML = "Updating post...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    id: 1,
                    title: "Updated Title",
                    body: "Updated Post Content",
                    userId: 1
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const data = await response.json();

        console.log("PUT Response:", data);

        result.innerHTML = `
            <h2>Post Updated Successfully!</h2>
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
