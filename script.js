function updateClock() {
    
    const now = new Date();


    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const time = `${hours}:${minutes}:${seconds}`;

    const dateOptions = { 
        day: 'numeric',
        weekday: 'long', 
        year: 'numeric', 
        month: 'long',  
    };
    const date = now.toLocaleDateString('en-US', dateOptions); 
    const timeElement = document.getElementById('time');


    timeElement.innerHTML = `
        <span style="font-size: 3em; font-weight: bold; display: block;">${time}</span>
        <span style="font-size: 1.2em; opacity: 0.7; display: block; margin-top: 5px;">${date}</span>
    `;
}
setInterval(updateClock, 1000);

