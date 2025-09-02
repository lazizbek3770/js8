function setColor(color) {
    document.querySelectorAll('.card').forEach(card => {
      card.style.background = color;
    });
  }
  
  function setShape(shape) {
    document.querySelectorAll('.card').forEach(card => {
      card.className = 'card ' + shape; 
    });
  }