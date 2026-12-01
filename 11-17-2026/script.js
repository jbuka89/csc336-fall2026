let formElement = document.querySelector();

formElement.addEventListener("submit",async (e) => {
    e.preventDefault();

    let response = await fetch("/test");
    let data = await response.json();
})