const socket = io("https://livex-backend-1.onrender.com");

const eventsDiv = document.getElementById("events");

socket.on("connect", () => {
  console.log("✅ Connected to LiveX backend");
});

socket.on("new_event", (data) => {
  const { username, amount, type } = data;
  const event = document.createElement("div");
  event.classList.add("event");
  event.innerText = `${username} just ${type === 'donation' ? 'donated' : 'purchased'} $${amount}!`;
  eventsDiv.prepend(event);

  // Auto remove after 15 seconds
  setTimeout(() => event.remove(), 15000);
});