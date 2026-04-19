# Build Stage
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

# Copy csproj files and restore dependencies
COPY ["src/RealEstateParkingSystem.Domain/RealEstateParkingSystem.Domain.csproj", "src/RealEstateParkingSystem.Domain/"]
COPY ["src/RealEstateParkingSystem.Application/RealEstateParkingSystem.Application.csproj", "src/RealEstateParkingSystem.Application/"]
COPY ["src/RealEstateParkingSystem.Infrastructure/RealEstateParkingSystem.Infrastructure.csproj", "src/RealEstateParkingSystem.Infrastructure/"]
COPY ["src/RealEstateParkingSystem.WebAPI/RealEstateParkingSystem.WebAPI.csproj", "src/RealEstateParkingSystem.WebAPI/"]
COPY ["src/RealEstateParkingSystem.SharedKernel/RealEstateParkingSystem.SharedKernel.csproj", "src/RealEstateParkingSystem.SharedKernel/"]

RUN dotnet restore "src/RealEstateParkingSystem.WebAPI/RealEstateParkingSystem.WebAPI.csproj"

# Copy the rest of the code and build
COPY . .
WORKDIR "/src/src/RealEstateParkingSystem.WebAPI"
RUN dotnet build "RealEstateParkingSystem.WebAPI.csproj" -c Release -o /app/build

# Publish Stage
FROM build AS publish
RUN dotnet publish "RealEstateParkingSystem.WebAPI.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime Stage
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "RealEstateParkingSystem.WebAPI.dll"]
