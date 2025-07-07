# TrilhasDoConhecimento

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.3.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Directory Structure
```txt
src/
│
├── app/
│   ├── core/                          # Core services & interceptors
│   │   ├── auth/
│   │   │   ├── auth.service.ts *
│   │   │   └── auth.guard.ts *
│   │   │
│   │   ├── http/
│   │   │   ├── request.service.ts       # Generic HTTP helper
│   │   │   └── http.interceptor.ts *      # HTTP interceptor
│   │   │
│   │   └── resolve/
│   │       ├── career-detail.resolve.ts 
│   │       └── career-overview.resolve.ts 
│   │
│   ├── layouts/
│   │   └── main-layout/
│   │       └── main-layout.component.ts
│   │
│   ├── student-area/
│   │   ├── pages/
│   │   │   ├── my-careers.component.ts *
│   │   │   └── my-trail.component.ts *
│   │   │
│   │   ├── student-area.module.ts
│   │   └── student.service.ts           # Student-specific logic
│   │
│   ├── shared/
|   |   ├── services/
|   |   │   └── shared.service.ts 
|   |   |
│   │   └── components/
│   │       ├── header/
│   │       │   └── header.component.ts *  # Standalone
│   │       |
│   │       ├── footer/
│   │       |   └── footer.component.ts * # Standalone
│   │       |
│   │       └── dialogs/
│   │           ├── animation-dialog.component.ts
│   │           ├── changes-dialog.component.ts
│   │           └── confirm-dialog.component.ts
|   |
│   ├── home/
│   │   ├── pages/
│   │   │   ├── career-overview.component.ts
│   │   │   └── career-detail.component.ts
│   │   └── home.module.ts
│   │
│   ├── login/
│   │   ├── pages/
│   │   │   └── login.component.ts
│   │   └── login.module.ts
│   │
│   ├── models/
│   │   ├── career.model.ts
│   │   └── course.model.ts
│   │
│   ├── register/
│   │   ├── pages/
│   │   │   └── register.component.ts
│   │   └── register.module.ts
│   │
│   ├── app.routes.ts                   # Central route definitions
│   └── app.component.ts
│
└── main.ts
