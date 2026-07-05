/**
 * Muhammad Muneeb - Portfolio Data Configuration
 * 
 * INSTRUCTIONS FOR ADDING NEW PROJECTS:
 * 1. Place your new project image in the `assets/` folder on your PC.
 * 2. Copy one of the project block objects below inside the `projectData` array.
 * 3. Update the `title`, `description`, `image`, and `category` as needed.
 * 4. Keep the category to either "web", "app", or "bot" for the filters to work.
 * 5. Save the file and refresh your browser!
 */

const projectData = [
    
    {
        "id": 1,
        "title": "Restaurant App",
        "description": "This is a  Android application designed for managing a restaurant. The app allows users to register, log in, browse the restaurant menu, and also admin add ,delete,update new menu items. It is developed using modern Android development practices and uses Firebase for backend services.",
        "images": [
            "assets/R1.jpeg",
            "assets/R2.jpeg",
            "assets/R3.jpeg",
            "assets/R4.jpeg",
            "assets/R5.jpeg",
            "assets/R6.jpeg"
        ],
        "category": "app",
        "liveUrl": "",
        "githubUrl": "https://github.com/muneebsatti447-tec/Restaurant-App"
    },
    {
        "id": 2,
        "title": "Hostel Management System",
        "description": "Here are simple descriptions in English for each file:\n\nFile/Class\tDescription (What it does)\nProgram.cs\tStarts the application, displays menus, and controls the overall program flow.\nSmartHostel.csproj\tContains the project configuration, .NET version, and build settings.\nPROJECT_REPORT.txt\tContains the project's documentation, objectives, features, and implementation details.\nPerson.cs\tAn abstract base class that stores common information shared by all people, such as ID, Name, and Email.\nStudent.cs\tRepresents a hostel student and stores student-related information.\nStaff.cs\tRepresents hostel staff members such as Admin, Warden, and other employees.\nRoom.cs\tStores room information such as room number, capacity, occupancy, and availability.\nComplaint.cs\tRepresents student complaints and tracks their status.\nFinance.cs\tManages financial records, including mess bills and fines.\nAttendance.cs\tStores attendance records and notification information.\nIReportable.cs\tDefines a contract for classes that can generate reports.\nICalculatable.cs\tDefines a contract for classes that perform calculations.\nAuthService.cs\tHandles user authentication, login, and access control.\nStudentService.cs\tPerforms student-related operations such as adding, updating, deleting, and searching students.\nRoomService.cs\tManages room allocation, room availability, and room transfers.\nComplaintService.cs\tHandles complaint submission, updates, and resolution.\nMessFineService.cs\tCalculates and manages mess bills, fines, and payments.\nAttendanceNotifService.cs\tManages student attendance and sends notifications.\nReportService.cs\tGenerates reports for students, rooms, complaints, finance, and attendance.\nConsoleHelper.cs\tProvides helper methods for displaying the console UI and validating user input.\nDataStore.cs\tActs as the central data storage, managing data collections and saving/loading data using JSON.",
        "images": [
            "assets/h1.jpg"
        ],
        "category": "app",
        "liveUrl": "",
        "githubUrl": "https://github.com/muneebsatti447-tec/Smart-Hostel-Management-System"
    },
 
    {
        "id": 3,
        "title": "Pocket Option Bot",
        "description": "Pocket Option Trade Manager Automation Bot\n\nThis project automates the trading workflow between Pocket Option and a Trade Manager.\n\nFeatures\nOpens Pocket Option and Trade Manager automatically.\nReads the current trade amount from the Trade Manager.\nUpdates the trade amount in Pocket Option.\nClicks the AI Trade button to execute a trade.\nMonitors the trade result (Win/Loss).\nOn Win:\nMarks W in the Trade Manager.\nStarts a new session.\nReads the new trade amount.\nUpdates Pocket Option with the new amount.\nContinues trading.\nOn Loss:\nMarks L next to the traded amount.\nWaits for the Trade Manager to generate the next amount.\nUpdates Pocket Option with the new amount.\nContinues trading until a winning trade occurs.\nImplements a daily stop-loss equal to 20% below the highest account balance reached during the day.\nAutomatically resets and starts a new trading session when a new day begins.\nTechnologies\nPython\nSelenium or Playwright\nPyAutoGUI (optional)\nOpenCV (optional for screen recognition)\n\nDisclaimer: This project is for educational and automation purposes only. Users are responsible for complying with the terms and conditions of their broker or trading platform. Automated trading may involve financial risk.",
        "images": [
            "assets/p1.jpg"
        ],
        "category": "bot",
        "liveUrl": "",
        "githubUrl": "https://github.com/muneebsatti447-tec/Pocket_Option_bot/tree/main"
    }
];
























