const seatBtn = document.querySelector(".seat");
const selectedSeatEl = document.getElementById("selected_seat");
const timerEl = document.getElementById("timer");
const bookBtn = document.getElementById("book_btn");
const payBtn = document.getElementById("pay_btn");
const cancelBtn = document.getElementById("cancel_btn");
const statusMsg = document.getElementById("status_msg");

const HOLD_SECONDS = 15;
let seatStatus = "available";
let selectedSeat = null;
let timeLeft = 0;
let timerId = null;

function setSeatStatus(newStatus) {
    seatStatus = newStatus;
    seatBtn.classList.remove("available", "locked", "booked");
    seatBtn.classList.add(newStatus);
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function releaseSeat(message) {
    clearInterval(timerId);
    timerId = null;
    timeLeft = 0;
    selectedSeat = null;

    setSeatStatus("available");
    selectedSeatEl.textContent = "None";
    timerEl.textContent = "--:--";

    bookBtn.hidden = false;
    payBtn.hidden = true;
    cancelBtn.hidden = true;
    statusMsg.textContent = message;
}

seatBtn.addEventListener("click", () => {
    if (seatStatus === "locked") {
        statusMsg.textContent = "Seat E5 is currently on hold. Complete payment or cancel.";
        return;
    }

    if (seatStatus === "booked") {
        statusMsg.textContent = "Seat E5 is already booked.";
        return;
    }

    selectedSeat = seatBtn.dataset.seat;
    selectedSeatEl.textContent = selectedSeat;
    statusMsg.textContent = `Seat ${selectedSeat} selected. Click Book Now.`;
});

bookBtn.addEventListener("click", () => {
    if (!selectedSeat) {
        statusMsg.textContent = "Please click Seat E5 first to select it.";
        return;
    }

    if (seatStatus !== "available") {
        return;
    }

    setSeatStatus("locked");
    timeLeft = HOLD_SECONDS;
    timerEl.textContent = formatTime(timeLeft);

    bookBtn.hidden = true;
    payBtn.hidden = false;
    cancelBtn.hidden = false;
    statusMsg.textContent = `Seat ${selectedSeat} is locked! Pay before the timer runs out.`;

    clearInterval(timerId);
    timerId = setInterval(() => {
        timeLeft -= 1;

        if (timeLeft <= 0) {
            releaseSeat("Time expired! Seat E5 is available again.");
            return;
        }

        timerEl.textContent = formatTime(timeLeft);
    }, 1000);
});

payBtn.addEventListener("click", () => {
    if (seatStatus !== "locked") {
        return;
    }

    clearInterval(timerId);
    timerId = null;

    setSeatStatus("booked");
    timerEl.textContent = "--:--";

    bookBtn.hidden = true;
    payBtn.hidden = true;
    cancelBtn.hidden = true;
    statusMsg.textContent = `Payment successful! Seat ${selectedSeat} is confirmed.`;
});

cancelBtn.addEventListener("click", () => {
    if (seatStatus !== "locked") {
        return;
    }

    releaseSeat("Booking canceled. Seat E5 is available again.");
});