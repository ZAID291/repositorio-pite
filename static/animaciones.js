// efecto glow dinámico en cards

document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(20,241,217,0.12),
        rgba(15,23,42,0.65))`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.background = "rgba(15,23,42,0.65)";
    });
});