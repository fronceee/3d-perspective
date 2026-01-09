// TODO: Select all card elements
// Hint: Use document.querySelectorAll('.card')

// TODO: Loop through each card and add a 'mousemove' event listener
// Hint: Use forEach() to iterate through the cards

// TODO: Inside the mousemove event handler:
// 1. Get the mouse position relative to the card
//    Hint: Use event.offsetX and event.offsetY
// 2. Calculate the card center
//    Hint: Use card.offsetWidth / 2 and card.offsetHeight / 2
// 3. Calculate rotation angles based on mouse position
//    Hint: rotateY depends on horizontal position (offsetX - centerX)
//    Hint: rotateX depends on vertical position (centerY - offsetY)
// 4. Apply transform with perspective and rotation
//    Hint: card.style.transform = `perspective(800px) rotateX(${angleX}deg) rotateY(${angleY}deg)`

// TODO: Add a 'mouseleave' event listener to reset the card
// Hint: Reset transform to return the card to its original position
