const allQuestions = [
{
    question: "Email stands for:",
    options: ["Electric Mail", "Electronic Mail", "Emergency Mail", "Efficient Mail"],
    answer: "Electronic Mail"
},
{
    question: "Which one is an email service?",
    options: ["Gmail", "Chrome", "Excel", "Paint"],
    answer: "Gmail"
},
{
    question: "An email address contains:",
    options: ["Only numbers", "A '@' symbol", "A '$' symbol", "None"],
    answer: "A '@' symbol"
},
{
    question: "You can send __________ through email.",
    options: ["Messages", "Files", "Pictures", "All of these"],
    answer: "All of these"
},
{
    question: "The inbox is used for:",
    options: ["Deleted emails", "Received emails", "Sent emails", "Draft emails"],
    answer: "Received emails"
},
{
    question: "The 'To' field in email contains:",
    options: ["Email subject", "Email body", "Receiver's address", "Sender's name"],
    answer: "Receiver's address"
},
{
    question: "Which symbol separates user name and domain in email?",
    options: ["#", "@", "&", "$"],
    answer: "@"
},
{
    question: "Gmail is a service provided by:",
    options: ["Yahoo", "Rediff", "Google", "Microsoft"],
    answer: "Google"
},
{
    question: "Which of these is not a valid email domain?",
    options: [".com", ".in", ".gov", ".exe"],
    answer: ".exe"
},
{
    question: "Which folder stores draft emails?",
    options: ["Inbox", "Outbox", "Drafts", "Trash"],
    answer: "Drafts"
},
{
    question: "What is an attachment in email?",
    options: ["Greeting", "Subject", "File sent with mail", "Email address"],
    answer: "File sent with mail"
},
{
    question: "The Cc field is used for:",
    options: ["Sending blind copies", "Sending carbon copies", "Composing a message", "Canceling a message"],
    answer: "Sending carbon copies"
},
{
    question: "Which folder keeps spam emails?",
    options: ["Inbox", "Sent", "Junk", "Outbox"],
    answer: "Junk"
},
{
    question: "Which part of an email shows the topic?",
    options: ["Subject line", "Message", "Cc", "Draft"],
    answer: "Subject line"
},
{
    question: "Which key is used to send email in most apps?",
    options: ["Enter", "Ctrl", "Shift", "Send button"],
    answer: "Send button"
},
{
    question: "A mail that fails to deliver goes to:",
    options: ["Inbox", "Spam", "Outbox", "Bounce message"],
    answer: "Bounce message"
},
{
    question: "Bcc stands for:",
    options: ["Blind carbon copy", "Big central copy", "Best carbon copy", "Blocked communication copy"],
    answer: "Blind carbon copy"
},
{
    question: "Email spam is:",
    options: ["Safe emails", "Unwanted messages", "Personal mails", "Secure content"],
    answer: "Unwanted messages"
},
{
    question: "What do we use to reply to an email?",
    options: ["Forward", "Delete", "Reply", "Inbox"],
    answer: "Reply"
},
{
    question: "To send the same email to many people use:",
    options: ["Spam", "Cc/Bcc", "Attachment", "Draft"],
    answer: "Cc/Bcc"
},
{
    question: "What is the Internet?",
    options: ["A software", "A search engine", "A global network of computers", "A website"],
    answer: "A global network of computers"
},
{
    question: "What does 'www' stand for?",
    options: ["World Wide Web", "Wide Web World", "Web World Wide", "World Web Window"],
    answer: "World Wide Web"
},
{
    question: "A web browser is used to:",
    options: ["Write code", "View websites", "Create animations", "Scan viruses"],
    answer: "View websites"
},
{
    question: "Which is a web browser?",
    options: ["Google Chrome", "MS Word", "Excel", "Windows"],
    answer: "Google Chrome"
},
{
    question: "Which protocol is used for browsing web pages?",
    options: ["HTTP", "FTP", "SMTP", "IP"],
    answer: "HTTP"
},
{
    question: "Which of these is not a browser?",
    options: ["Mozilla Firefox", "Safari", "Internet Explorer", "Google"],
    answer: "Google"
},
{
    question: "A URL is:",
    options: ["A type of virus", "A text editor", "A web address", "A folder"],
    answer: "A web address"
},
{
    question: "HTTPS is a:",
    options: ["Secure version of HTTP", "Protocol for email", "Printer setting", "None"],
    answer: "Secure version of HTTP"
},
{
    question: "The full form of ISP is:",
    options: ["Internet Source Protocol", "Internet Service Provider", "Intranet Service Provider", "Internal Server Program"],
    answer: "Internet Service Provider"
},
{
    question: "Google.com is an example of a:",
    options: ["Web server", "Web browser", "Website", "Protocol"],
    answer: "Website"
},
{
    question: "What is a homepage?",
    options: ["The first page of a website", "A virus page", "The last page of a website", "A page in MS Word"],
    answer: "The first page of a website"
},
{
    question: "Which of these is a search engine?",
    options: ["Google", "Facebook", "Gmail", "Wikipedia"],
    answer: "Google"
},
{
    question: "What is incognito mode in browsers?",
    options: ["Playing videos", "Private browsing", "Virus scanning", "Chatting feature"],
    answer: "Private browsing"
},
{
    question: "The reload button in a browser:",
    options: ["Restarts the computer", "Refreshes the webpage", "Deletes cookies", "Opens settings"],
    answer: "Refreshes the webpage"
},
{
    question: "The software used to access the Internet is:",
    options: ["Media Player", "Calculator", "Browser", "Paint"],
    answer: "Browser"
},
{
    question: "Which one of the following is an example of an Internet protocol?",
    options: ["HTML", "FTP", "CSS", "PHP"],
    answer: "FTP"
},
{
    question: "What does IP stand for?",
    options: ["Internet Program", "Internal Protocol", "Internet Protocol", "Information Port"],
    answer: "Internet Protocol"
},
{
    question: "HTML stands for:",
    options: ["HyperText Markup Language", "HyperTool Main Language", "Home Tool Markup Language", "None"],
    answer: "HyperText Markup Language"
},
{
    question: "Which device connects a computer to the Internet?",
    options: ["Router", "CPU", "Printer", "Scanner"],
    answer: "Router"
},
{
    question: "What is the function of cookies in a browser?",
    options: ["Clean the screen", "Save website data", "Increase speed", "Stop viruses"],
    answer: "Save website data"
},
{
    question: "The browser's address bar is used for:",
    options: ["Entering a web address", "Typing documents", "Searching files", "None"],
    answer: "Entering a web address"
},
{
    question: "Google Chrome is developed by:",
    options: ["Microsoft", "Mozilla", "Google", "Apple"],
    answer: "Google"
},
{
    question: "Safari browser is commonly used in:",
    options: ["Windows", "Android", "Apple devices", "Linux"],
    answer: "Apple devices"
},
{
    question: "What is a tab in a browser?",
    options: ["A tool to create a file", "A key on keyboard", "A new webpage window", "A virus"],
    answer: "A new webpage window"
},
{
    question: "What is downloading?",
    options: ["Sending a file", "Receiving a file", "Printing a file", "Erasing a file"],
    answer: "Receiving a file"
},
{
    question: "What does a hyperlink do?",
    options: ["Zooms a page", "Refreshes a page", "Takes you to another page", "Plays a video"],
    answer: "Takes you to another page"
},
{
    question: "The refresh icon looks like:",
    options: ["A folder", "A magnifying glass", "A circular arrow", "A cross"],
    answer: "A circular arrow"
},
{
    question: "Which is an online activity?",
    options: ["Typing in Notepad", "Using Paint", "Browsing websites", "Playing offline games"],
    answer: "Browsing websites"
},
{
    question: "Which button stops a page from loading?",
    options: ["Close", "Back", "Reload", "Stop (X)"],
    answer: "Stop (X)"
},
{
    question: "Search engines help to:",
    options: ["Draw pictures", "Format a pen drive", "Find information", "Create folders"],
    answer: "Find information"
},
{
    question: "Which of these is an input device needed for using the Internet?",
    options: ["Printer", "Mouse", "Projector", "Pen drive"],
    answer: "Mouse"
},
{
    question: "A bookmark in a browser is used to:",
    options: ["Color the screen", "Save favorite sites", "Play music", "Check spelling"],
    answer: "Save favorite sites"
},
{
    question: "What is a firewall?",
    options: ["Hardware part", "Protective software", "Browser extension", "Monitor"],
    answer: "Protective software"
},
{
    question: "Ctrl + T shortcut in a browser is used for:",
    options: ["Closing a tab", "Opening a new tab", "Refreshing page", "Opening history"],
    answer: "Opening a new tab"
},
{
    question: "Ctrl + W shortcut in browser:",
    options: ["Closes tab", "Opens tab", "Saves page", "Prints page"],
    answer: "Closes tab"
},
{
    question: "What is the function of a search engine?",
    options: ["Send email", "Browse photos", "Locate information", "Paint drawings"],
    answer: "Locate information"
},
{
    question: "Ctrl + D in a browser:",
    options: ["Downloads file", "Bookmarks page", "Deletes cookies", "Opens email"],
    answer: "Bookmarks page"
},
{
    question: "An internet browser is also called:",
    options: ["Scanner", "Viewer", "Web browser", "Clipboard"],
    answer: "Web browser"
},
{
    question: "The Google homepage displays:",
    options: ["Email", "Search bar", "Paint", "PowerPoint"],
    answer: "Search bar"
},
{
    question: "Which part of a browser shows web address?",
    options: ["Taskbar", "Menu bar", "Address bar", "Status bar"],
    answer: "Address bar"
}
];