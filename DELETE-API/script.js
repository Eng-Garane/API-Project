
async function deletePost() {

    const result = document.getElementById("result");

    try {

        result.innerHTML = "Deleting post...";

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "DELETE"
            }
        );

        console.log("HTTP Status Code:", response.status);

        if (response.ok) {

            result.innerHTML = `
                <h2>Post Deleted Successfully!</h2>
                <p>HTTP Status Code: ${response.status}</p>
                <p>Post ID: 1</p>
            `;

            console.log("Post deleted successfully!");

        } else {

            result.innerHTML = "Failed to delete post";

            console.log("Failed to delete post");

        }

    } catch (error) {

        result.innerHTML = "Error: " + error.message;

        console.log("Error:", error.message);

    }
}
