# 🏥 AI-Powered Medical Assistant

<p align="center">
  <strong>An Intelligent Full-Stack Healthcare Assistance Platform</strong>
  <br/>
  AI-assisted medical information, symptom analysis, document processing, and appointment management.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" />
  <img src="https://img.shielwds.io/badge/Groq_AI-000000?style=for-the-badge" />
</p>

---

## 📌 About the Project

AI-Powered Medical Assistant is a full-stack web application designed to make healthcare-related information and basic medical assistance more accessible through AI integration.

The platform combines a **Java Spring Boot backend** with a **React frontend** and a MySQL database. It integrates AI services for medical chat, symptom analysis, medicine information, and image analysis, along with OCR-based medical document processing.

The application also includes secure authentication, role-based access control, appointment management, PDF report generation, and an administrative dashboard.

## ✨ Key Features

### 🤖 AI-Powered Assistance
- **AI Medical Chat:** Interact with an AI assistant to obtain medical-related information.
- **Symptom Analysis:** Submit symptoms and receive AI-generated analysis.
- **Medicine Information:** Retrieve AI-assisted information about medicines.
- **Image Analysis:** Submit images for AI-assisted analysis of supported image categories.

### 📄 Medical Document Processing
- Upload medical documents in supported formats.
- Extract document text using Tesseract OCR.
- Generate AI-assisted analysis of extracted medical information.

### 📅 Appointment Management
- Book medical appointments.
- Manage appointment information through the application.

### 📊 Reports and Administration
- Generate downloadable PDF reports for symptom analyses.
- Admin dashboard with application statistics.
- User management with role-based access.

### 🔐 Security and Emergency Assistance
- User registration and login.
- JWT-based authentication.
- Role-based authorization using Spring Security.
- SOS functionality to locate nearby hospitals using location-based services.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Backend Architecture | Layered Architecture, RESTful APIs |
| ORM | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT, BCrypt |
| Database | MySQL |
| Frontend | React.js, JavaScript |
| UI | HTML, CSS, Tailwind CSS |
| Build Tool | Maven |
| AI Integration | Groq API |
| OCR | Tesseract OCR |
| PDF Generation | OpenPDF |
| Location Services | OpenStreetMap, Nominatim, Overpass API |
| Development Tools | IntelliJ IDEA, VS Code, Postman |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

The application follows a layered backend architecture to separate responsibilities and improve maintainability.

```text
                 ┌────────────────────────┐
                 │     React Frontend     │
                 │     (Vite / UI)        │
                 └───────────┬────────────┘
                             │
                        REST API Calls
                             │
                 ┌───────────▼────────────┐
                 │    Spring Boot        │
                 │      Backend          │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │     Controllers        │
                 │   Handle API Requests  │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │       Services         │
                 │   Business Logic       │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │    Repositories        │
                 │   Spring Data JPA      │
                 └───────────┬────────────┘
                             │
                 ┌───────────▼────────────┐
                 │       MySQL            │
                 │      Database          │
                 └────────────────────────┘

       External Integrations:
       Groq AI API | Tesseract OCR | OpenStreetMap
```

## 🔄 How It Works

1. Users register or log in through the React frontend.
2. The backend authenticates users using JWT and applies role-based authorization.
3. The frontend communicates with Spring Boot through REST APIs.
4. Backend services process requests and interact with the MySQL database through Spring Data JPA.
5. AI-related requests are processed through the Groq API.
6. Medical document uploads are processed using Tesseract OCR before AI-assisted analysis.
7. Generated reports and application information are made available through the frontend.

## 📁 Project Structure

```text
ai-medical-assistant/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/medical/ai/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── repository/
│       │       ├── security/
│       │       ├── service/
│       │       └── jwt/
│       │
│       └── resources/
│           └── application.properties
│
├── uploads/
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md
```

## ⚙️ Local Setup and Installation

### 1. Prerequisites

Install the following before running the application:

- Java JDK
- MySQL Server
- Node.js and npm
- Git
- Tesseract OCR

### 2. Clone the Repository

```bash
git clone https://github.com/Premsagar27/ai-medical-assistant.git
```

Navigate into the project:

```bash
cd ai-medical-assistant
```

### 3. Configure the Database

Create the MySQL database:

```sql
CREATE DATABASE ai_medical_assistant;
```

Configure the database connection using environment variables.

### 4. Configure Environment Variables

Set the following environment variables before starting the backend:

| Variable | Description |
|---|---|
| `DB_URL` | MySQL database connection URL |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `GROQ_API_KEY` | Groq API key |
| `JWT_SECRET` | Secret key for JWT authentication |
| `PORT` | Backend server port |
| `UPLOAD_DIR` | File upload storage directory |
| `TESSERACT_DATA_PATH` | Tesseract OCR data directory |

**Important:** Never commit actual API keys, database passwords, or JWT secrets to GitHub.

### 5. Run the Backend

From the project root directory:

**Windows PowerShell:**

```powershell
.\mvnw.cmd spring-boot:run
```

**Linux / macOS:**

```bash
./mvnw spring-boot:run
```

### 6. Run the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed by Vite in your browser.

## 🔒 Security

- JWT-based authentication for protected endpoints.
- Spring Security for request authorization.
- BCrypt password hashing.
- Role-based access control for user and admin functionality.
- Environment variables for sensitive application configuration.

## 🚀 Future Improvements

- Cloud deployment and production environment configuration.
- Automated testing and continuous integration.
- Enhanced monitoring and application logging.

## ⚠️ Medical Disclaimer

This application is developed for educational and informational purposes. AI-generated responses and analyses are not a substitute for professional medical advice, diagnosis, or treatment. Users should consult qualified healthcare professionals for medical concerns.

## 👨‍💻 Author

**PREMSAGAR Y J**

Electronics and Communication Engineering | Java Full Stack Developer

[GitHub Profile](https://github.com/Premsagar27)

---

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>