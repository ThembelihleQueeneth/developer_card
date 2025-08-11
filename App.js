const developerCard = {
    devID:4,
    devName : "scriptKid",
    yearsExperience: 0.5,
    isActive: true,
    pictureUrl: "https://api.dicebear.com/9.x/adventurer/svg?seed=Eden",
    email: "script@example.com",
    phone: "397-223-9883",
    skills: ["HTML","CSS"],
    bio: "Eager and new to the scene, scriptKid has spent the last 6 months mastering the foundational web technologies of HTML and CSS to build clean, static websites."
}



function createDeveloperCard(card) {
    
    const container = document.createElement('div');
    container.style.border = '1px solid #ccc';
    container.style.borderRadius = '8px';
    container.style.padding = '16px';
    container.style.maxWidth = '300px';
    container.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    container.style.fontFamily = 'sans-serif';
    container.style.margin = '16px auto';

    const img = document.createElement('img');
    img.src = card.pictureUrl;
    img.alt = `${card.devName}'s picture`;
    img.style.width = '100px';
    img.style.height = '100px';
    img.style.borderRadius = '50%';
    img.style.display = 'block';
    img.style.margin = '0 auto 12px auto';

    const name = document.createElement('h2');
    name.textContent = card.devName;
    name.style.textAlign = 'center';

    const id = document.createElement('p');
    id.textContent = `ID: ${card.devID}`;

    const experience = document.createElement('p');
    experience.textContent = `Experience: ${card.yearsExperience} years`;

    const active = document.createElement('p');
    active.textContent = `Active: ${card.isActive ? 'Yes' : 'No'}`;

    const email = document.createElement('p');
    email.innerHTML = `Email: <a href="mailto:${card.email}">${card.email}</a>`;

    const phone = document.createElement('p');
    phone.innerHTML = `Phone: <a href="tel:${card.phone}">${card.phone}</a>`;

    const skills = document.createElement('p');
    skills.textContent = `Skills: ${card.skills.join(', ')}`;

    const bio = document.createElement('p');
    bio.textContent = card.bio;

    container.appendChild(img);
    container.appendChild(name);
    container.appendChild(id);
    container.appendChild(experience);
    container.appendChild(active);
    container.appendChild(email);
    container.appendChild(phone);
    container.appendChild(skills);
    container.appendChild(bio);

    document.addEventListener('DOMContentLoaded', () => {
        document.body.appendChild(container);
    });
}

createDeveloperCard(developerCard);
