async function getADog() {
    const response = await fetch("https://random.dog/woof.json");
    console.log(response);
    const data = await response.json();
    console.log(data);
}