const post = {
  username: "Priyanka",
  caption: "Full-Stack Artificial Intelligence Engineer in the making...",
  likes: 888,
  comments: [
    "Wow, that's inspiring! Keep going 🚀",
    "Proud of you, Priyanka 👏",
    "Future looks bright with your skills ✨",
    "Can't wait to see your projects!",
    "You're motivating me to learn AI too 💡"
  ],

  addLike() {
    this.likes++;
  }
};

const { username, caption, likes, comments } = post;

console.log("Username: " + username);
console.log("Caption: " + caption);