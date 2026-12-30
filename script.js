
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const mentors = [
    {
        id: 1,
        name: "Aarav Sharma",
        initials: "AS",
        tone: "purple",
        role: "AI Engineer",
        subject: "Artificial Intelligence",
        level: "Expert",
        skills: ["Python", "Machine Learning", "Deep Learning"],
        availability: "Weekends",
        rating: "4.9",
        sessions: 120
    },
    {
        id: 2,
        name: "Priya Desai",
        initials: "PD",
        tone: "peach",
        role: "Frontend Developer",
        subject: "Web Development",
        level: "Advanced",
        skills: ["React", "JavaScript", "CSS"],
        availability: "Evenings",
        rating: "4.8",
        sessions: 85
    },
    {
        id: 3,
        name: "Rohan Mehta",
        initials: "RM",
        tone: "mint",
        role: "Software Engineer",
        subject: "Data Structures",
        level: "Expert",
        skills: ["Java", "DSA", "Problem Solving"],
        availability: "Weekends",
        rating: "4.9",
        sessions: 96
    },
    {
        id: 4,
        name: "Sneha Kapoor",
        initials: "SK",
        tone: "blue",
        role: "UI/UX Designer",
        subject: "Design",
        level: "Advanced",
        skills: ["Figma", "UI Design", "Research"],
        availability: "Flexible",
        rating: "4.7",
        sessions: 64
    },
    {
        id: 5,
        name: "Vikram Rao",
        initials: "VR",
        tone: "purple",
        role: "Career Coach",
        subject: "Career Guidance",
        level: "Expert",
        skills: ["Interviews", "Resume", "Communication"],
        availability: "Evenings",
        rating: "4.9",
        sessions: 150
    },
    {
        id: 6,
        name: "Ananya Singh",
        initials: "AN",
        tone: "peach",
        role: "ML Researcher",
        subject: "Artificial Intelligence",
        level: "Advanced",
        skills: ["NLP", "Python", "Neural Networks"],
        availability: "Weekends",
        rating: "4.8",
        sessions: 72
    }
];

let sessions = [
    {
        id: 101,
        mentor: "Aarav Sharma",
        topic: "Introduction to Machine Learning",
        date: "04",
        month: "JAN",
        time: "10:00 AM",
        status: "upcoming",
        type: "1:1 Mentorship"
    },
    {
        id: 102,
        mentor: "Priya Desai",
        topic: "Building responsive websites",
        date: "06",
        month: "JAN",
        time: "05:00 PM",
        status: "upcoming",
        type: "1:1 Mentorship"
    },
    {
        id: 103,
        mentor: "Rohan Mehta",
        topic: "Data Structures and Algorithms",
        date: "08",
        month: "JAN",
        time: "02:00 PM",
        status: "upcoming",
        type: "1:1 Mentorship"
    },
    {
        id: 104,
        mentor: "Sneha Kapoor",
        topic: "Design fundamentals",
        date: "22",
        month: "DEC",
        time: "04:00 PM",
        status: "completed",
        type: "1:1 Mentorship"
    }
];

let circles = [
    {
        id: 1,
        name: "AI & Machine Learning",
        icon: "✦",
        topic: "Artificial Intelligence",
        desc: "Explore machine learning, neural networks and practical AI projects together.",
        members: 128,
        level: "All levels",
        schedule: "Weekends"
    },
    {
        id: 2,
        name: "DSA Problem Solvers",
        icon: "⌘",
        topic: "Programming",
        desc: "Practice coding challenges, discuss approaches and improve problem-solving.",
        members: 96,
        level: "Intermediate",
        schedule: "Daily"
    },
    {
        id: 3,
        name: "Web Creators Club",
        icon: "◇",
        topic: "Web Development",
        desc: "Build websites, share feedback and learn modern frontend development.",
        members: 84,
        level: "Beginner",
        schedule: "Weekends"
    },
    {
        id: 4,
        name: "Career Launchpad",
        icon: "↗",
        topic: "Career Guidance",
        desc: "Prepare for internships, interviews and your first professional opportunities.",
        members: 76,
        level: "All levels",
        schedule: "Weekly"
    },
    {
        id: 5,
        name: "Product Builders",
        icon: "◈",
        topic: "Projects",
        desc: "Turn ideas into prototypes through collaboration and peer feedback.",
        members: 62,
        level: "Intermediate",
        schedule: "Weekly"
    },
    {
        id: 6,
        name: "Design Thinking",
        icon: "✧",
        topic: "Design",
        desc: "Explore user experience, interface design and creative problem solving.",
        members: 51,
        level: "All levels",
        schedule: "Flexible"
    }
];

let skills = [
    {
        name: "Ishita Verma",
        initials: "IV",
        offer: "Python Programming",
        want: "UI/UX Design",
        level: "Intermediate"
    },
    {
        name: "Kabir Shah",
        initials: "KS",
        offer: "Web Development",
        want: "Data Structures",
        level: "Advanced"
    },
    {
        name: "Meera Joshi",
        initials: "MJ",
        offer: "Graphic Design",
        want: "Java Programming",
        level: "Intermediate"
    },
    {
        name: "Dev Patel",
        initials: "DP",
        offer: "Java Programming",
        want: "Machine Learning",
        level: "Advanced"
    },
    {
        name: "Nisha Rao",
        initials: "NR",
        offer: "Public Speaking",
        want: "Python Programming",
        level: "Intermediate"
    },
    {
        name: "Aditya Kumar",
        initials: "AK",
        offer: "Machine Learning",
        want: "Web Development",
        level: "Advanced"
    }
];

let posts = [
    {
        id: 1,
        name: "Aarav Sharma",
        initials: "AS",
        tone: "purple",
        time: "2 hours ago",
        text: "Just completed my first machine learning project! My biggest takeaway: start with a simple baseline before trying complex models. Happy to share what I learned.",
        likes: 24,
        liked: false,
        comments: 8
    },
    {
        id: 2,
        name: "Priya Desai",
        initials: "PD",
        tone: "peach",
        time: "5 hours ago",
        text: "Looking for two people interested in building a small React project this weekend. Beginners are welcome. Let's learn by building something real!",
        likes: 18,
        liked: false,
        comments: 5
    },
    {
        id: 3,
        name: "Rohan Mehta",
        initials: "RM",
        tone: "mint",
        time: "Yesterday",
        text: "A useful DSA tip: explain your approach in plain English before writing code. It makes debugging and communicating your solution much easier.",
        likes: 31,
        liked: false,
        comments: 12
    }
];

let joinedCircles = new Set([1, 3]);

// LOCAL STORAGE

function save() {
    localStorage.setItem("mentormesh-data", JSON.stringify({
        sessions,
        circles,
        posts,
        skills,
        joinedCircles: [...joinedCircles]
    }));
}

try {
    const saved = JSON.parse(
        localStorage.getItem("mentormesh-data")
    );

    if (saved) {
        sessions = saved.sessions || sessions;
        circles = saved.circles || circles;
        posts = saved.posts || posts;
        skills = saved.skills || skills;
        joinedCircles = new Set(
            saved.joinedCircles || [...joinedCircles]
        );
    }
} catch (error) {
    console.warn("Saved demo data could not be loaded.", error);
}

// HELPER FUNCTIONS

function toast(message) {
    const t = $("#toast");
    t.textContent = message;
    t.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
        t.classList.remove("show");
    }, 2500);
}

function initialsAvatar(initials, tone) {
    const colors = {
        purple: "#8976df",
        peach: "#d89a80",
        mint: "#72b9a2",
        blue: "#729ed5"
    };

    return `
    <div class="avatar"
      style="background:${colors[tone] || "#8976df"}">
      ${initials}
    </div>
  `;
}

// RENDER MENTORS

function mentorCard(m, featured = false) {
    return `
    <article class="mentor-card">

      <div class="mentor-top">

        ${initialsAvatar(m.initials, m.tone)}

        <div>
          <h3>${m.name}</h3>

          <div class="mentor-meta">
            ${m.role} · ${m.level}
          </div>
        </div>

      </div>

      <p>
        ${m.sessions} mentoring sessions completed.
      </p>

      <div class="tag-row">
        ${m.skills.map(s => `<span>${s}</span>`).join("")}
      </div>

      <div class="card-bottom">

        <small>
          ★ ${m.rating} · ${m.availability}
        </small>

        <button
          class="outline-btn"
          data-book="${m.id}"
        >
          Book session
        </button>

      </div>

    </article>
  `;
}

function renderMentors() {
    const q = $("#mentorSearch").value.toLowerCase();
    const subject = $("#mentorSubject").value;
    const level = $("#mentorLevel").value;

    const filtered = mentors.filter(m => {
        const matchText =
            `${m.name} ${m.role} ${m.subject} ${m.skills.join(" ")}`
                .toLowerCase()
                .includes(q);

        const matchSubject =
            subject === "all" || m.subject === subject;

        const matchLevel =
            level === "all" || m.level === level;

        return matchText && matchSubject && matchLevel;
    });

    $("#mentorGrid").innerHTML =
        filtered.map(m => mentorCard(m)).join("") ||
        `<div class="empty-state">No mentors found. Try another search.</div>`;

    bindDynamic();
}

function renderRecommended() {
    $("#recommendedMentors").innerHTML =
        mentors.slice(0, 3).map(m => mentorCard(m, true)).join("");

    bindDynamic();
}

// RENDER LEARNING CIRCLES

function renderCircles() {
    $("#circleGrid").innerHTML = circles.map(c => `
    <article class="circle-card">

      <div class="circle-icon">${c.icon}</div>

      <h3>${c.name}</h3>

      <p>${c.desc}</p>

      <div class="tag-row">
        <span>${c.topic}</span>
        <span>${c.level}</span>
      </div>

      <div class="card-bottom">

        <small>
          ${c.members} members · ${c.schedule}
        </small>

        <button
          class="outline-btn"
          data-join="${c.id}"
        >
          ${joinedCircles.has(c.id) ? "Joined ✓" : "Join circle"}
        </button>

      </div>

    </article>
  `).join("");

    bindDynamic();
}

// RENDER SESSIONS

function sessionMarkup(s) {
    return `
    <div class="session-item">

      <div class="date-tile">
        <b>${s.date}</b>
        <small>${s.month}</small>
      </div>

      <div class="session-info">

        <b>${s.topic}</b>

        <small>
          ${s.mentor} · ${s.time}
        </small>

      </div>

      <span class="session-status">
        ${s.status}
      </span>

      ${s.status === "upcoming"
            ? `<button
            class="outline-btn"
            data-cancel="${s.id}"
          >Cancel</button>`
            : ""
        }

    </div>
  `;
}

function renderSessions(filter = "upcoming") {
    const list = sessions.filter(s =>
        filter === "all" || s.status === filter
    );

    $("#allSessionsList").innerHTML =
        list.map(sessionMarkup).join("") ||
        `<div class="empty-state">No sessions found.</div>`;

    $("#upcomingList").innerHTML =
        sessions
            .filter(s => s.status === "upcoming")
            .slice(0, 3)
            .map(sessionMarkup)
            .join("") ||
        `<div class="empty-state">No upcoming sessions.</div>`;

    bindDynamic();
}

// RENDER SKILL EXCHANGE

function renderSkills() {
    $("#skillGrid").innerHTML = skills.map(s => `
    <article class="skill-card mentor-card">

      <div class="mentor-top">

        ${initialsAvatar(s.initials, "purple")}

        <div>
          <h3>${s.name}</h3>
          <div class="mentor-meta">${s.level}</div>
        </div>

      </div>

      <p>Can teach: <b>${s.offer}</b></p>

      <p>Wants to learn: <b>${s.want}</b></p>

      <div class="card-bottom">

        <span class="skill-match">
          <span></span> Open to exchange
        </span>

        <button
          class="outline-btn"
          data-skill="${s.name}"
        >
          Connect
        </button>

      </div>

    </article>
  `).join("");

    bindDynamic();
}

// COMMUNITY FEED

function renderFeed() {
    $("#feed").innerHTML = posts.map(p => `
    <article class="post-card">

      <div class="post-head">

        ${initialsAvatar(p.initials, p.tone)}

        <div>
          <b>${p.name}</b>
          <small>${p.time} · Student community</small>
        </div>

      </div>

      <p>${escapeHTML(p.text)}</p>

      <div class="post-actions">

        <button
          class="${p.liked ? "liked" : ""}"
          data-like="${p.id}"
        >
          ♡ ${p.likes} likes
        </button>

        <button data-comment="${p.id}">
          ◯ ${p.comments} comments
        </button>

        <button data-share="${p.id}">
          ↗ Share
        </button>

      </div>

    </article>
  `).join("");

    bindDynamic();
}

// PREVENT HTML INJECTION IN POSTS

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

// PAGE NAVIGATION

const pageNames = {
    overview: "Overview",
    mentors: "Find a mentor",
    circles: "Learning circles",
    sessions: "My sessions",
    community: "Community",
    skills: "Skill exchange",
    profile: "My profile"
};

function go(page) {
    $$(".page").forEach(p =>
        p.classList.remove("active-page")
    );

    $(`#${page}Page`).classList.add("active-page");

    $$(".nav-link").forEach(b =>
        b.classList.toggle("active", b.dataset.page === page)
    );

    $("#pageCrumb").textContent = pageNames[page];

    $("#sidebar").classList.remove("open");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    if (page === "sessions") {
        renderSessions("upcoming");
    }
}

// DYNAMIC BUTTON EVENTS

function bindDynamic() {

    $$("[data-book]").forEach(b =>
        b.onclick = () => openBook(Number(b.dataset.book))
    );

    $$("[data-join]").forEach(b =>
        b.onclick = () => {
            const id = Number(b.dataset.join);

            joinedCircles.has(id)
                ? joinedCircles.delete(id)
                : joinedCircles.add(id);

            save();
            renderCircles();

            toast(
                joinedCircles.has(id)
                    ? "You joined the learning circle!"
                    : "You left the learning circle."
            );
        }
    );

    $$("[data-cancel]").forEach(b =>
        b.onclick = () => {
            const s = sessions.find(
                x => x.id === Number(b.dataset.cancel)
            );

            if (confirm(`Cancel your session with ${s.mentor}?`)) {
                sessions = sessions.filter(x => x.id !== s.id);

                save();
                renderSessions();

                toast("Session cancelled.");
            }
        }
    );

    $$("[data-skill]").forEach(b =>
        b.onclick = () =>
            openModal(
                "Propose a skill exchange",
                `
          <p class="modal-copy">
            Send a request to ${b.dataset.skill}
            to exchange knowledge.
          </p>

          <form class="modal-form" id="skillForm">

            <label>
              What can you offer?
              <input required placeholder="e.g. Java fundamentals">
            </label>

            <label>
              What would you like to learn?
              <input required placeholder="e.g. UI/UX design">
            </label>

            <label>
              Message
              <textarea required placeholder="Tell them what you would like to work on..."></textarea>
            </label>

            <button class="primary-btn">
              Send exchange request
            </button>

          </form>
        `
            )
    );

    $$("[data-like]").forEach(b =>
        b.onclick = () => {
            const p = posts.find(
                x => x.id === Number(b.dataset.like)
            );

            p.liked = !p.liked;
            p.likes += p.liked ? 1 : -1;

            save();
            renderFeed();
        }
    );

    $$("[data-comment]").forEach(b =>
        b.onclick = () =>
            toast("Comment thread opened — this demo keeps discussion local.")
    );

    $$("[data-share]").forEach(b =>
        b.onclick = () => {
            const p = posts.find(
                x => x.id === Number(b.dataset.share)
            );

            navigator.clipboard?.writeText(p.text)
                .then(() => toast("Post copied to clipboard."))
                .catch(() => toast("Select and copy the post text to share."));
        }
    );
}

// MODAL SYSTEM

function openModal(title, body) {
    $("#modalTitle").textContent = title;
    $("#modalBody").innerHTML = body;

    $("#modalBackdrop").classList.add("open");

    $("#modalBody")
        .querySelector("form")
        ?.addEventListener("submit", e => {

            e.preventDefault();

            const form = e.target;

            const values = [
                ...form.querySelectorAll("input,select,textarea")
            ].map(x => x.value);

            if (form.id === "bookForm") {

                const m = mentors.find(
                    x => x.id === Number(form.dataset.mentor)
                );

                sessions.unshift({
                    id: Date.now(),
                    mentor: m.name,
                    topic: values[0],
                    date: values[1].split("-")[2] || "TBD",
                    month: values[1]
                        ? new Date(values[1] + "T12:00:00")
                            .toLocaleString("en", { month: "short" })
                            .toUpperCase()
                        : "TBD",
                    time: values[2],
                    status: "upcoming",
                    type: "1:1 Mentorship"
                });

                toast("Your mentorship request has been added!");

            } else if (form.id === "postForm") {

                posts.unshift({
                    id: Date.now(),
                    name: "Mayank K.",
                    initials: "MK",
                    tone: "",
                    time: "Just now",
                    text: values[0],
                    likes: 0,
                    liked: false,
                    comments: 0
                });

                renderFeed();

                toast("Your post is live in the community.");

            } else if (form.id === "circleForm") {

                circles.push({
                    id: Date.now(),
                    name: values[0],
                    icon: "✦",
                    topic: values[1],
                    desc: values[2],
                    members: 1,
                    level: "All levels",
                    schedule: "To be decided"
                });

                renderCircles();

                toast("Your learning circle has been created.");

            } else if (form.id === "skillForm") {

                toast("Exchange request sent (demo).");

            } else if (form.id === "mentorForm") {

                toast("Your mentor application has been recorded (demo).");

            } else if (form.id === "profileForm") {

                const n = values[0];

                $("#profileName").textContent = n;
                $("#profileBio").textContent = values[1];

                toast("Profile updated.");

            }

            save();

            $("#modalBackdrop").classList.remove("open");

            if ($("#sessionsPage").classList.contains("active-page")) {
                renderSessions("upcoming");
            }

        });
}

// BOOKING FORM

function openBook(id) {
    const m = mentors.find(x => x.id === id);

    openModal(
        "Book a mentorship session",

        `
      <p class="modal-copy">
        Request a one-to-one session with
        <b>${m.name}</b>.
        Available: ${m.availability}.
      </p>

      <form
        class="modal-form"
        id="bookForm"
        data-mentor="${m.id}"
      >

        <label>
          What would you like help with?
          <input
            required
            placeholder="e.g. Understanding neural networks"
          >
        </label>

        <label>
          Preferred date
          <input
            type="date"
            required
            min="${new Date().toISOString().slice(0, 10)}"
          >
        </label>

        <label>
          Preferred time

          <select required>
            <option value="">Choose a time</option>
            <option>10:00 AM</option>
            <option>2:00 PM</option>
            <option>5:00 PM</option>
            <option>6:30 PM</option>
            <option>7:00 PM</option>
          </select>

        </label>

        <button class="primary-btn">
          Confirm session request
        </button>

      </form>
    `
    );
}

// CLOSE MODAL

$("#modalClose").onclick = () =>
    $("#modalBackdrop").classList.remove("open");

$("#modalBackdrop").onclick = e => {
    if (e.target.id === "modalBackdrop") {
        $("#modalBackdrop").classList.remove("open");
    }
};

// NAVIGATION EVENTS

$$(".nav-link").forEach(b =>
    b.onclick = () => go(b.dataset.page)
);

$$("[data-go]").forEach(b =>
    b.onclick = () => go(b.dataset.go)
);

$("#mobileMenu").onclick = () =>
    $("#sidebar").classList.toggle("open");

// SEARCH AND FILTER EVENTS

$("#mentorSearch").addEventListener(
    "input",
    renderMentors
);

$("#mentorSubject").onchange = renderMentors;
$("#mentorLevel").onchange = renderMentors;

// SESSION FILTERS

$$(".tab").forEach(t =>
    t.onclick = () => {
        $$(".tab").forEach(x =>
            x.classList.remove("active")
        );

        t.classList.add("active");

        renderSessions(t.dataset.filter);
    }
);

// CREATE LEARNING CIRCLE

$("#createCircle").onclick = () =>
    openModal(
        "Create a learning circle",

        `
      <form class="modal-form" id="circleForm">

        <label>
          Circle name
          <input required placeholder="e.g. Python Project Club">
        </label>

        <label>
          Main topic
          <input required placeholder="e.g. Python">
        </label>

        <label>
          What will members do?
          <textarea required placeholder="Describe the learning goals and activities..."></textarea>
        </label>

        <button class="primary-btn">
          Create circle
        </button>

      </form>
    `
    );

// CREATE COMMUNITY POST

$("#newPost").onclick = $("#composerOpen").onclick = () =>
    openModal(
        "Share with the community",

        `
      <form class="modal-form" id="postForm">

        <label>
          Your post

          <textarea
            required
            maxlength="600"
            placeholder="Share a question, resource, lesson or achievement..."
          ></textarea>

        </label>

        <button class="primary-btn">
          Publish post
        </button>

      </form>
    `
    );

// OFFER SKILL

$("#offerSkill").onclick = () =>
    openModal(
        "Offer a skill",

        `
      <p class="modal-copy">
        Your offer will help other students discover a learning partner.
      </p>

      <form class="modal-form" id="skillForm">

        <label>
          Skill you can teach
          <input required placeholder="e.g. Java programming">
        </label>

        <label>
          Skill you want to learn
          <input required placeholder="e.g. UI design">
        </label>

        <label>
          Short introduction
          <textarea required placeholder="How can you help each other?"></textarea>
        </label>

        <button class="primary-btn">
          Publish skill offer
        </button>

      </form>
    `
    );

// BECOME A MENTOR

$("#becomeMentor").onclick = () =>
    openModal(
        "Become a mentor",

        `
      <p class="modal-copy">
        Share your experience and help another student move forward.
      </p>

      <form class="modal-form" id="mentorForm">

        <label>
          Area you can mentor
          <input required placeholder="e.g. Data Structures">
        </label>

        <label>
          Your experience
          <input required placeholder="e.g. Projects, coursework or work experience">
        </label>

        <label>
          How would you help students?
          <textarea required placeholder="Describe your mentoring approach..."></textarea>
        </label>

        <button class="primary-btn">
          Submit application
        </button>

      </form>
    `
    );

// EDIT PROFILE

$("#editProfile").onclick = () =>
    openModal(
        "Edit your profile",

        `
      <form class="modal-form" id="profileForm">

        <label>
          Display name
          <input
            required
            value="${$("#profileName").textContent}"
          >
        </label>

        <label>
          About you
          <textarea required>${$("#profileBio").textContent}</textarea>
        </label>

        <button class="primary-btn">
          Save changes
        </button>

      </form>
    `
    );

// NOTIFICATIONS AND HELP

$("#notificationBtn").onclick = () =>
    toast("You are all caught up on notifications.");

$("#exploreHelp").onclick = () =>
    toast("Start by finding a mentor or joining a learning circle.");

// INITIAL PAGE RENDERING

renderRecommended();
renderMentors();
renderCircles();
renderSessions();
renderSkills();
renderFeed();

// PERSISTENT LIGHT AND DARK THEME

(function setupTheme() {

    const savedTheme =
        localStorage.getItem("mentormesh-theme") || "light";

    const applyTheme = theme => {

        document.body.classList.toggle(
            "dark-theme",
            theme === "dark"
        );

        const icon = document.getElementById("themeIcon");
        const label = document.querySelector(".theme-label");

        if (icon) {
            icon.textContent = theme === "dark" ? "☀" : "☾";
        }

        if (label) {
            label.textContent =
                theme === "dark" ? "Light mode" : "Dark mode";
        }

        const meta = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (meta) {
            meta.content =
                theme === "dark" ? "#0d1424" : "#10172a";
        }

    };

    applyTheme(savedTheme);

    document.getElementById("themeToggle")
        ?.addEventListener("click", () => {

            const next =
                document.body.classList.contains("dark-theme")
                    ? "light"
                    : "dark";

            localStorage.setItem("mentormesh-theme", next);

            applyTheme(next);

            toast(
                next === "dark"
                    ? "Dark mode enabled."
                    : "Light mode enabled."
            );

        });

})();

// DYNAMIC CURRENT DATE

(function setCurrentDate() {

    const dateLabel = document.querySelector(
        ".welcome-row .eyebrow"
    );

    if (dateLabel) {

        dateLabel.textContent =
            new Intl.DateTimeFormat("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }).format(new Date()).toUpperCase();

    }

})();

// CLOSE DIALOG USING ESCAPE KEY

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        document.getElementById("modalBackdrop")
            ?.classList.remove("open");

    }

});
