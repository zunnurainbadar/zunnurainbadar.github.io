// contact form -> emailjs
emailjs.init({ publicKey: "RnKgl-QWNJm7SIicv" });

const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = form.querySelector("button");
  btn.disabled = true;
  status.textContent = "Sending...";

  emailjs.sendForm("service_2uxbbvq", "template_u2we6la", form).then(
    () => {
      form.reset();
      status.textContent = "Thanks, I'll get back to you soon.";
      btn.disabled = false;
    },
    (err) => {
      console.error(err);
      status.textContent = "That didn't go through. Email me directly instead?";
      btn.disabled = false;
    }
  );
});
