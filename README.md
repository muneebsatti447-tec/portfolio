# Muhammad Muneeb's Portfolio

Welcome to your new professional portfolio! This is a dynamic, fully-frontend web application that allows you to beautifully showcase your skills in App Development, Web Development, and Trading Bot Development. 

## Live Portfolio Website

You can visit my professional portfolio using the link below:

[View My Portfolio](https://portfolio-blue-one-061uxx6n9v.vercel.app/)


## How to View Locally
You can simply double-click `index.html` to open it in your browser. 
Alternatively, for the best experience, run a local server:
```
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your browser.

## How to Add New Projects
Since this portfolio runs entirely on your PC without needing a complex backend, you can easily add new projects manually!

1. **Add Your Image**: Place your new project image (e.g. `my-new-bot.png`) inside the `d:\portfolio\assets\` folder.
2. **Update the Database**: Open the file `d:\portfolio\js\project_data.js` in any text editor (like Notepad).
3. **Add Project Details**: Copy one of the project blocks (inside the `{ }` brackets) and paste it into the list. Update the text, like so:
```javascript
{
    id: 99,
    title: "My New Trading Bot",
    description: "An incredible algorithmic bot running on a custom matrix.",
    image: "assets/my-new-bot.png", 
    category: "bot", // Use "bot", "web", or "app"
    liveUrl: "#",
    githubUrl: "#"
}
```
4. **Refresh**: Refresh your browser, and the project will automatically appear categorized correctly!

Enjoy your stunning new portfolio!
