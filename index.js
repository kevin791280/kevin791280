const botones = document.querySelectorAll('.panel button');

botones.forEach(boton => {
  boton.addEventListener('click', () => {
    if (boton.classList.contains('discord')) {
      window.location.href = 'https://discord.gg/fgqzYeuq';  // página dentro de tu sitio
    } else if (boton.classList.contains('youtube')) {
      window.location.href = 'https://www.youtube.com/@Schatz-l1w';  // página dentro de tu sitio
    }
  });
});

