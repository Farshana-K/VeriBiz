# AI Usage – VeriBiz

## 1. AI Tools Used

I used the following AI tools during the development of VeriBiz:

- **ChatGPT:** Used for requirement analysis, project planning, architecture design, code generation, debugging, test data generation and documentation.
- **Claude AI:** Used for frontend design suggestions and improving the visual appearance and user experience of the application.

I used AI as a development assistant to accelerate implementation within the given time frame. The generated code was inspected and refined based on my technical knowledge, coding conventions and project requirements.

## 2. Areas Where AI Was Used

### Project Planning and Initial Setup

- Analysing the technical assignment and identifying functional and technical requirements.
- Planning the application workflow and development approach.
- Generating the initial Clean Architecture folder structure.
- Separating responsibilities across the domain, application, infrastructure and presentation layers.
- Identifying required dependencies and generating installation commands instead of installing each library separately.

### Backend Development

- Generating initial implementations for entities, DTOs, repository interfaces, use cases and controllers.
- Implementing business application submission and draft recovery.
- Integrating document storage, email services and AI-assisted document review.
- Implementing reviewer authentication and refresh token rotation.
- Implementing application status transitions and AI usage limits.

### Frontend Development

- Generating the initial React and TypeScript frontend.
- Improving the UI design and user experience using ChatGPT and Claude AI.
- Refactoring API communication using a dedicated service layer.
- Implementing Redux Toolkit and asynchronous thunks.
- Improving document preview, download functionality, confirmation modals and notifications.

### Testing and Documentation

- Generating synthetic business application data.
- Creating sample PDF and image registration documents.
- Generating automated tests for core application logic.
- Preparing project documentation and deployment configurations.

## 3. Key Prompts Used

### Prompt 1: Technology Stack and Backend Architecture

The following prompt was provided to ChatGPT to define the technology stack, backend architecture, folder structure and coding standards for the project. The original prompt has been formatted for readability while preserving its technical requirements.

**Technology Stack**

For the implementation, use the following technologies:

| Category | Technology |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| State Management | Redux Toolkit |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Architecture | Clean Architecture |
| Validation | Zod |
| Reviewer Authentication | JWT, HTTP-only cookies, bcrypt for password and token hashing |
| Document Storage | MongoDB GridFS |
| Email Service | Resend |
| AI Integration | LLM API with real and mock services |

**Backend Architecture Requirements**

The backend should follow Clean Architecture with the following folder structure inside `src`.

#### Application Layer

- **DTOs:** Every incoming request from the frontend should have appropriate DTOs, including authentication requests.
- **Interfaces:** Define interfaces for use cases with meaningful names and typed input and output DTOs. For example, `execute(data: LoginInputDTO): Promise<LoginOutputDTO>`. Maintain separate interfaces for external services.
- **Use Cases:** Each use case should implement its corresponding interface. Repository interfaces from the domain layer should be injected through constructors. Follow consistent naming conventions, such as `private _adminRepo: IAdminRepository`.
- **Mappers:** Use mappers to convert data between domain entities and database persistence models.

#### Domain Layer

- Define all domain entities as classes with constructors and private properties.
- Provide public getters and setters where required.
- Define repository interfaces for database operations.
- Implement a generic base repository interface for common database operations.

#### Infrastructure Layer

- **Database:** Include Mongoose models and schemas.
- **Repositories:** Implement domain repository interfaces and extend the generic base repository where applicable.
- **Services:** Implement external services using their corresponding interfaces.

#### Presentation Layer

- **Controllers:** Inject the corresponding use-case interfaces into controllers and follow meaningful naming conventions.
- **Middlewares:** Maintain authentication, error handling and other middleware separately.
- **Routes:** Define application routes separately.
- **Schemas:** Use Zod to validate all incoming requests.
- **Types:** Maintain Express type extensions, including `express.d.ts`.

#### Factory

Maintain a separate factory layer responsible for dependency wiring.

Instantiate repositories, services, use cases and controllers through factories. Use the controller instances created by factories in the route definitions.

#### Shared

Maintain reusable utilities and constants, including:

- AppError
- API response utilities
- HTTP status codes
- Response messages

Use these shared utilities in controllers and use cases instead of directly hardcoding status codes and response structures.

Include `app.ts` and `server.ts` as the application entry files.

Generate the backend folder structure according to these requirements and provide the implementation as a ZIP archive.

### Prompt 2: Backend Code Standardization

Refactor the generated backend to follow consistent variable naming conventions, factory-based dependency injection, reusable success and error response utilities, centralized HTTP status codes, response messages and API route constants.

Controllers should use try-catch blocks and forward errors to centralized error-handling middleware.

### Prompt 3: Frontend Architecture Refactoring

Refactor the existing frontend without changing its UI design.

Introduce a dedicated API service layer, Redux Toolkit asynchronous thunks, separate Redux slices, reusable TypeScript types, validation schemas and centralized API and page route constants.

### Prompt 4: UI and User Experience Improvements

Improve the visual appearance and user experience of the business onboarding portal and reviewer dashboard.

Include document preview and download functionality, appropriate icons, confirmation modals and toast notifications.

ChatGPT and Claude AI were used to assist with frontend design improvements.

### Prompt 5: Authentication and Session Management

Implement JWT access and refresh token rotation using HTTP-only cookies.

When the access token expires, the frontend should request a new access token using the refresh token. The backend should rotate the refresh token and invalidate the previous token.

### Prompt 6: Server-Side Pagination

Implement server-side pagination and status filtering for the reviewer dashboard instead of retrieving all application records at once.

### Prompt 7: AI Usage and Cost Control

Implement real AI document review with a configurable global daily usage limit.

Configure the application to allow five real AI review attempts per day. Once the limit is reached, use a clearly labelled mock fallback that requires manual verification.

Ensure that the final approval or rejection decision is always made by a human reviewer.

### Prompt 8: Test Data Generation

Generate fictional business application details and corresponding registration documents in PDF and image formats.

Include different scenarios that can be used to manually test document uploads, business information matching, AI review and the application workflow.

### Purpose of These Prompts

These prompts were used to guide AI-generated implementations according to my architectural decisions, coding standards and functional requirements.

The initial generated code was inspected, and additional corrective prompts were provided whenever the implementation did not meet the expected structure or behaviour.
## 4. Incorrect or Suboptimal AI Outputs and Corrections

During development, I identified several areas where the initial AI-generated code did not fully meet my architecture and coding standards. I reviewed the implementation and provided additional instructions to correct these issues.

### Issue 1: Incomplete Adherence to Clean Architecture and SOLID Principles

The initial AI-generated implementation did not consistently follow the dependency injection approach and separation of responsibilities that I intended to maintain.

**How I identified it:**

I inspected the generated controllers, use cases and dependency creation process and noticed that the implementation could be improved to reduce coupling between components.

**Correction:**

I instructed AI to implement factory-based dependency injection, where repositories, services and use cases are instantiated through factories and the required dependencies are injected into controllers.

This improved separation of responsibilities, maintainability and testability.

### Issue 2: Inconsistent API Responses and Hardcoded Values

The initial implementation did not consistently use centralized utilities and constants for API responses, route names and HTTP status codes.

**How I identified it:**

While reviewing the generated controllers and routes, I noticed repeated response structures and hardcoded values.

**Correction:**

I instructed AI to introduce:

- Reusable `sendSuccess` and `sendError` utilities.
- Centralized HTTP status codes.
- Common response message constants.
- API route constants.
- Consistent error-handling mechanisms.

These changes helped maintain consistency and reduce code duplication throughout the backend.

### Issue 3: Inconsistent Coding Conventions

Some of the generated code did not follow my preferred variable naming conventions, controller structure and error-handling approach.

**How I identified it:**

I compared the generated implementation with the coding standards and architecture patterns I had followed in my previous projects.

**Correction:**

I provided my existing code as a reference and instructed AI to follow consistent variable naming, constructor-based dependency injection, controller methods with try-catch blocks and centralized error handling.

### Issue 4: Missing Frontend Service Layer and Asynchronous Thunks

The initial AI-generated frontend did not include the dedicated service layer and Redux Toolkit asynchronous thunk structure that I wanted.

**How I identified it:**

While reviewing the frontend implementation, I noticed that API communication and state management responsibilities were not separated according to my preferred architecture.

**Correction:**

I instructed AI to refactor the frontend by introducing:

- A dedicated API service layer.
- Redux Toolkit `createAsyncThunk`.
- Separate Redux slices for state management.
- Centralized API and page route constants.
- Reusable TypeScript interfaces and types.
- Separate validation schemas.

The existing UI design was preserved while improving the internal code structure.

### Issue 5: Limited Document Review Functionality

The initial application review page displayed the uploaded document's filename but did not provide an option to inspect its contents before submission.

**How I identified it:**

While reviewing the application workflow, I noticed that users needed a way to confirm whether they had selected the correct registration document.

**Correction:**

I requested document preview and download functionality for locally selected documents in the business application review step.

I also ensured that human reviewers could access and inspect the submitted registration document alongside the business details and AI-generated findings.

## 5. Developer Contributions and Manual Review

Although AI assisted with code generation, I actively participated in the technical decisions, implementation review and refinement of the application.

My contributions included:

- Analysing the assignment requirements and defining the application workflow.
- Selecting the technology stack and Clean Architecture approach.
- Providing existing project structures and coding examples as references.
- Reviewing AI-generated code for adherence to Clean Architecture and SOLID principles.
- Defining the factory-based dependency injection approach.
- Introducing standardized API responses, route constants, HTTP status codes and response messages.
- Defining variable naming conventions and controller error-handling patterns.
- Improving frontend architecture through service layers and Redux asynchronous thunks.
- Identifying missing functionality and providing corrective prompts.
- Configuring external services and environment variables.
- Troubleshooting application and integration issues.
- Manually testing application functionality using sample business data and registration documents.

These improvements were driven by my inspection of the generated code and my understanding of software development principles.

## 6. Testing and Verification

I performed manual functional testing of the application using synthetic test data generated with AI assistance.

I used AI to generate sample business information, registration documents in PDF and image formats, and corresponding application details.

I manually entered the generated business information into the application, uploaded the corresponding documents and checked the application behaviour.

This approach helped me evaluate the business onboarding workflow, document handling, AI review functionality and reviewer interactions.

AI was also used to assist with generating automated tests for core application logic. External AI dependencies were mocked in relevant automated tests to avoid unnecessary API calls and costs.

The sample documents and business information used for testing were fictional and did not contain actual confidential business information.

## 7. Responsible AI Usage Within VeriBiz

The AI review functionality within VeriBiz is designed to assist human reviewers rather than replace them.

The AI analyses the submitted business information and registration document and generates structured findings to support the review process.

To ensure that the final decision remains under human control, the reviewer interface provides access to:

- Submitted business information.
- Original registration documents.
- Document preview and download options.
- AI-generated findings and explanations.
- Manual approval and rejection functionality.

If the AI produces an incorrect or incomplete finding, the reviewer can independently inspect the original document, compare it with the submitted information and make an appropriate decision.

To control API costs, the application is configured to allow five real AI review attempts per day. Once the daily limit is reached, the application uses a clearly labelled mock fallback that requires manual verification.

Mock results are not treated as actual document verification.

Sensitive credentials and API keys are maintained through backend environment variables and are not exposed in the frontend or committed to the repository.

## 8. Conclusion

AI-assisted development helped me accelerate the implementation of VeriBiz within the given time constraints.

Rather than directly accepting every AI-generated implementation, I reviewed the code, identified architectural inconsistencies, provided corrective instructions and refined the application according to my technical knowledge and project requirements.

This development process combined AI-assisted code generation with my own architecture decisions, code inspection, problem-solving and manual functional testing.