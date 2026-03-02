// FUNCTION FOR MULTIPLE OPTIONS 
function greetingBot(name, time) {
  let greetingMessage = "";
  switch (time) {
    case "morning":
      greetingMessage = `Good Morning, ${name}!`;
      break;
    case "afternoon":
      greetingMessage = `Good Afternoon, ${name}!`;
      break;
    case "night":
      greetingMessage = `Good Night, ${name}!`;
      break;
    default:
      greetingMessage = `Hello, ${name}!`;
  }
  return greetingMessage;
}

console.log(greetingBot("Priyanka", "morning"));



// FUNCTION FOR ONE OPTION ONLY 
function greetingBot(name, isMorning) {
  if (isMorning) {
    return `Good morning, ${name}!`;
  } else {
    return `Hello, ${name}!`;
  }
}

console.log(greetingBot("Priyanka", true));