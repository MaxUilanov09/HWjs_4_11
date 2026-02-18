const hourButton = document.querySelector('.hourButton');
const secondButton = document.querySelector('.secondButton');

const startHourTimer = () => {
    let interval = -1;
    let remTime = 3600;
    interval = setInterval(() => {
        hourButton.textContent = `${String(Math.floor(remTime / 60)).padStart(2, '0')}:${String(remTime % 60).padStart(2, '0')}`;
        if (interval !== -1 && remTime === 0) {
            clearInterval(interval);
            alert('The timer has ended');
            hourButton.textContent = 'Start an hour timer'
            return;
        }
        if (remTime === 1800) {
            alert('Only half left');
        }
        remTime--;
    }, 1000);
}

const startSecondTimer = () => {
    let start = Date.now();
    let target = start + 30 * 1000;
    let intervalId = setInterval(() => {
        if (Date.now() <= target) {
            current = Date.now();
            secondButton.textContent = `${String(Math.floor((target - current) / 1000)).padStart(2, '0')}:${String((target - current) % 1000).padStart(3, '0')}`;
            console.log(secondButton.textContent);
            if (target - current <= 1 * 1000) {
                secondButton.style.backgroundColor = 'rgba(200, 20, 20, 1)';
            }
        }
        else {
            clearInterval(intervalId);
            secondButton.textContent = 'Start a 30 second timer';
            secondButton.style.backgroundColor = 'blanchedalmond';
        }
    }, 1);
}