/*document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault(); //ДЛЯ ТОГО ЧТО БЫ ПРОВЕРИТЬ ДАННЫЕ В ПОЛЕ ДЛЯ ВОДА

  var isValid = true;
  var name = document.getElementById("name");
  var email = document.getElementById("email");
    var password = document.getElementById("password");
    var clearErrors = () => {
        document.querySelectorAll(".error-text").forEach(error => error.remove());
        
    
        }
    })

  function errorForm(message, input) {
    var errorLi = document.createElement("div");
    errorLi.className = "error-text";
    errorLi.textContent = "message";
    errorLi.style.color = "red";
    errorLi.style.fontSize = "14px";
    input.parentElement.appendChild = "errorLi";
    isValid = false; //для того что бы не отправлять форму если есть ошибки
    }

clearErrors ()
  
  

  if (name.ariaValueMax.trin()) errorForm("Введите имя", name); //для проверки если будет пустое поле
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.ariaValueMax.trin()))
    errorForm("Введите корректный email", emai);
  //это если email корректный
  if (password.ariaValueMax.trin().length < 6)
    errorForm("Пароль должен быть не менее 6 символов", password);
  if (isValid) {
      alert("Форма успешно отправлена!");
      document.getElementById ("form").requestFullscreen 
    }

});*/

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault(); // ДЛЯ ТОГО ЧТО БЫ ПРОВЕРИТЬ ДАННЫЕ В ПОЛЕ ДЛЯ ВОДА

  var isValid = true;
  var name = document.getElementById("name");
  var email = document.getElementById("email");
  var password = document.getElementById("password");

  var clearErrors = () => {
    document.querySelectorAll(".error-text").forEach((error) => error.remove());
  };

  clearErrors();

  function errorForm(message, input) {
    var errorLi = document.createElement("div");
    errorLi.className = "error-text";
    errorLi.textContent = message;
    errorLi.style.color = "red";
    errorLi.style.fontSize = "14px";
    input.parentElement.appendChild(errorLi);
    isValid = false; // для того что бы не отправлять форму если есть ошибки
  }

  if (name.value.trim()) errorForm("Введите имя", name); // для проверки если будет пустое поле
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
    errorForm("Введите корректный email", email); // это если email некорректный
  if (password.value.trim().length < 6)
    errorForm("Пароль должен быть не менее 6 символов", password);

  if (isValid) {
    alert("Форма успешно отправлена!");
    document.getElementById("form").requestFullscreen;
  }
});
