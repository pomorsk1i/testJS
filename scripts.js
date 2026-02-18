const mainInner = document.getElementById('main__inner');
const mainInner2 = document.getElementById('main__inner2');
const mainInner3 = document.getElementById('main__inner3');
const mainInner4 = document.getElementById('main__inner4');
const mainInner5 = document.getElementById('main__inner5');
const btn = document.getElementById('more__text');

// Функция для сброса состояния при изменении размера
function resetDisplay() {
  const screenWidth = window.innerWidth;
  
  // Скрываем все по умолчанию
  mainInner.style.display = 'none';
  mainInner2.style.display = 'none';
  mainInner3.style.display = 'none';
  mainInner4.style.display = 'none';
  mainInner5.style.display = 'none';
  
  // Сбрасываем текст кнопки
  btn.textContent = 'Показать все';
}

// Вызываем при загрузке
resetDisplay();

btn.addEventListener('click', function() {
  const screenWidth = window.innerWidth;

  if (screenWidth < 1010) {
    if (mainInner.style.display === 'none') {
      mainInner.style.display = 'flex';
      mainInner2.style.display = 'flex';
      this.textContent = 'Скрыть';
      
      // Убеждаемся, что другие скрыты
      mainInner3.style.display = 'none';
      mainInner4.style.display = 'none';
      mainInner5.style.display = 'none';
    } else {
      mainInner.style.display = 'none';
      mainInner2.style.display = 'none';
      this.textContent = 'Показать все';
    }
  } else {
    if (mainInner3.style.display === 'none') {
      mainInner3.style.display = 'flex';
      mainInner4.style.display = 'flex';
      mainInner5.style.display = 'flex';
      this.textContent = 'Скрыть';
      
      // Убеждаемся, что другие скрыты
      mainInner.style.display = 'none';
      mainInner2.style.display = 'none';
    } else {
      mainInner3.style.display = 'none';
      mainInner4.style.display = 'none';
      mainInner5.style.display = 'none';
      this.textContent = 'Показать все';
    }
  }
});

// Обновляем при изменении размера окна
window.addEventListener('resize', function() {
  resetDisplay();
});