const eventData = [
  {
    id: "easter-reflection",
    title: "Low Sunday Reflection Service",
    date: "2026-04-12",
    details:
      "A calm worship service after Easter week, focusing on rest, gratitude, and spiritual renewal."
  },
  {
    id: "youth-fellowship",
    title: "Youth Fellowship Night",
    date: "2026-05-03",
    details:
      "An evening of worship, testimonies, and Bible teaching for youth and young adults."
  },
  {
    id: "care-cell-meet",
    title: "Care Cell Leaders Meet",
    date: "2026-05-10",
    details:
      "Leadership gathering for all zone care cell heads to plan prayer and outreach initiatives."
  },
  {
    id: "family-sunday",
    title: "Family Blessing Sunday",
    date: "2026-05-24",
    details:
      "Special family-focused service with prayers for children, parents, and households."
  },
  {
    id: "regional-service",
    title: "Regional Language Worship Celebration",
    date: "2026-06-14",
    details:
      "Combined celebration featuring testimonies and worship in regional languages."
  }
];

const monthLabel = document.getElementById("monthLabel");
const calendarGrid = document.getElementById("calendarGrid");
const upcomingList = document.getElementById("upcomingList");
const pastList = document.getElementById("pastList");
const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");
const modal = document.getElementById("eventModal");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalBody = document.getElementById("modalBody");
const closeModal = document.getElementById("closeModal");

if (calendarGrid) {
  let currentDate = new Date();
  currentDate.setDate(1);

  const eventsByDate = new Map(eventData.map((e) => [e.date, e]));
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const openEventModal = (eventObj) => {
    modalTitle.textContent = eventObj.title;
    modalDate.textContent = new Date(eventObj.date).toDateString();
    modalBody.textContent = eventObj.details;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  };

  const renderLists = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sorted = [...eventData].sort((a, b) => a.date.localeCompare(b.date));
    const upcoming = sorted.filter((event) => new Date(event.date) >= today);
    const past = sorted.filter((event) => new Date(event.date) < today).reverse();

    const makeCard = (eventObj) => `
      <article class="card">
        <h4>${eventObj.title}</h4>
        <p class="muted">${new Date(eventObj.date).toDateString()}</p>
        <p>${eventObj.details}</p>
        <button class="event-btn" data-id="${eventObj.id}" type="button">Open event details</button>
      </article>
    `;

    upcomingList.innerHTML = upcoming.map(makeCard).join("") || "<p class='muted'>No upcoming events listed.</p>";
    pastList.innerHTML = past.map(makeCard).join("") || "<p class='muted'>No past events listed.</p>";

    document.querySelectorAll(".event-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const eventObj = eventData.find((event) => event.id === button.dataset.id);
        if (eventObj) {
          openEventModal(eventObj);
        }
      });
    });
  };

  const renderCalendar = () => {
    calendarGrid.innerHTML = "";
    dayNames.forEach((day) => {
      const dayElement = document.createElement("div");
      dayElement.className = "day-name";
      dayElement.textContent = day;
      calendarGrid.appendChild(dayElement);
    });

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    monthLabel.textContent = currentDate.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    });

    for (let i = 0; i < firstDay; i += 1) {
      const emptyCell = document.createElement("div");
      emptyCell.className = "day-cell";
      emptyCell.textContent = "";
      calendarGrid.appendChild(emptyCell);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cell = document.createElement("div");
      cell.className = "day-cell";
      cell.textContent = String(day);

      if (eventsByDate.has(dateString)) {
        cell.classList.add("is-event");
        cell.title = eventsByDate.get(dateString).title;
        cell.addEventListener("click", () => openEventModal(eventsByDate.get(dateString)));
      }

      calendarGrid.appendChild(cell);
    }
  };

  prevMonth.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonth.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
  });

  closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("show");
      modal.setAttribute("aria-hidden", "true");
    }
  });

  renderCalendar();
  renderLists();
}
