FROM mcr.microsoft.com/dotnet/sdk:9.0 AS build
WORKDIR /src

COPY ProjectManagementBack/ProjectManagementBack.csproj ProjectManagementBack/
RUN dotnet restore ProjectManagementBack/ProjectManagementBack.csproj --verbosity quiet

COPY ProjectManagementBack/ ProjectManagementBack/

RUN dotnet publish ProjectManagementBack/ProjectManagementBack.csproj \
    -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:9.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish .
EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENTRYPOINT ["dotnet", "ProjectManagementBack.dll"]