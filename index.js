const button = document.querySelector("button");

const changeMode = () => {
  document.body.classList.toggle("dark-mode");

  const icon = button.querySelector("i");

  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
};

button.addEventListener("click", changeMode);
