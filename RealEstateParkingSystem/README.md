# Real Estate & Smart Parking System

A comprehensive enterprise-level system built with ASP.NET Core 8.0 following Clean Architecture and SOLID principles.

## Features

- **Real Estate Module**: Property CRUD, advanced filtering, image management, and visit booking.
- **Smart Parking Module**: Spot management, live availability, QR code generation, and reservations.
- **Authentication**: JWT-based authentication with Role-Based Access Control (Guest, User, Owner, Admin).
- **Payments**: Integrated with Stripe for secure online transactions.
- **Infrastructure**: Serilog for logging, Global Exception Handling, and EF Core with SQL Server.

## Architecture

The project follows **Clean Architecture**:
- **Domain**: Core entities, enums, and repository interfaces.
- **Application**: Business logic, DTOs, and service interfaces.
- **Infrastructure**: Database context, repository implementations, and external services (Stripe, Email, QR).
- **WebAPI**: RESTful controllers and application configuration.

## Getting Started

### Prerequisites
- .NET 8.0 SDK
- Docker & Docker Compose
- SQL Server (if running locally without Docker)

### Running with Docker
1. Clone the repository.
2. Navigate to the root directory.
3. Run: `docker-compose up --build`
4. Access the API at `http://localhost:5000/swagger`

### Running Locally
1. Update the connection string in `src/RealEstateParkingSystem.WebAPI/appsettings.json`.
2. Run migrations: `dotnet ef database update`
3. Start the API: `dotnet run --project src/RealEstateParkingSystem.WebAPI`

## Deployment
- **Docker**: Containerized for easy deployment to any cloud provider.
- **CI/CD**: GitHub Actions workflow included for automated build and test.
- **Azure**: Ready for deployment to Azure App Service or AKS.

## License
MIT
