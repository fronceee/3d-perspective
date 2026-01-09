// TODO: Select all elements with the class "card"
// Hint: Use document.querySelectorAll() to get all card elements
const cards = // Your code here

cards.forEach((card) => {
  // TODO: Add a mousemove event listener to the card
  // Hint: Use addEventListener with "mousemove" event
  card.addEventListener("mousemove", function (e) {
    
    // TODO: Get the mouse position relative to the card
    // Hint: Use e.offsetX and e.offsetY to get coordinates within the element
    const x = // Your code here
    const y = // Your code here

    // TODO: Calculate the center point of the card
    // Hint: The center X is half the card's width (card.offsetWidth)
    // Hint: The center Y is half the card's height (card.offsetHeight)
    const centerX = // Your code here
    const centerY = // Your code here

    // TODO: Calculate rotation angles based on mouse position
    // Hint: Find the distance from center: (mousePos - center)
    // Hint: Normalize by dividing by the center value to get a range of -1 to 1
    // Hint: Multiply by a scale factor (like 15) to set rotation strength in degrees
    // Hint: rotateY controls left-right tilt (based on horizontal mouse position)
    // Hint: rotateX controls up-down tilt (based on vertical mouse position - note the reversal!)
    const rotateY = // Your code here
    const rotateX = // Your code here

    // TODO: Apply the 3D transform to the card
    // Hint: Use card.style.transform with a template string
    // Hint: Combine: perspective(800px), rotateX(), rotateY(), and scale(1.05)
    // Hint: Format: `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
    card.style.transform = // Your code here
  });

  // TODO: Add a mouseleave event listener to reset the card
  // Hint: Use addEventListener with "mouseleave" event
  card.addEventListener("mouseleave", function () {
    // TODO: Reset the transform to return the card to its original position
    // Hint: Set all rotations to 0deg and scale to 1
    // Hint: Keep the perspective at 800px
    card.style.transform = // Your code here
  });
});
