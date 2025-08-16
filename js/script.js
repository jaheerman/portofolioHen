  function sendToWhatsApp() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    const phone = '628871689757'; // Ganti dengan nomor WhatsApp kamu

    const text = `Halo, saya ${name} (${email}).%0A${message}`;
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  }

  function sendToEmail() {
    document.getElementById('contactForm').action = 'https://formspree.io/f/your_form_id'; // Ganti form ID kamu
    document.getElementById('contactForm').method = 'POST';
    document.getElementById('contactForm').submit();
  }