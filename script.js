const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", getUser);

function getUser() {
    const username = document.getElementById("username").value.trim();

    if (username === "") {
        result.innerHTML = '<p class="error">Please enter a username</p>';
        return;
    }

    fetch(`https://api.github.com/users/${username}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("User not found");
            }
            return response.json();
        })
        .then(data => {
            result.innerHTML = `
                <div class="profile">
                    <img src="${data.avatar_url}" alt="Avatar">
                    <h2>${data.name || "No name"} (${data.login})</h2>
                    <p><strong>Location:</strong> ${data.location || "Not specified"}</p>
                    <p><strong>Email:</strong> ${data.email || "Not available"}</p>
                    <p><strong>Followers:</strong> ${data.followers}</p>
                    <p><strong>Following:</strong> ${data.following}</p>
                    <p><strong>Public Repos:</strong> ${data.public_repos}</p>
                    <p>
                        <strong>GitHub:</strong>
                        <a href="${data.html_url}" target="_blank">${data.html_url}</a>
                    </p>
                    <p>
                        <strong>Blog:</strong>
                        ${data.blog 
                            ? `<a href="${data.blog}" target="_blank">${data.blog}</a>` 
                            : "Not available"}
                    </p>
                </div>
            `;
        })
        .catch(error => {
            result.innerHTML = `<p class="error">${error.message}</p>`;
        });
}