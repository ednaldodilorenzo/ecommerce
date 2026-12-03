val springCloudVersion = providers.gradleProperty("springCloudVersion").get()

dependencyManagement {
    imports {
        mavenBom(
            "org.springframework.cloud:spring-cloud-dependencies:$springCloudVersion"
        )
    }
}

dependencies {
    implementation(
        "org.springframework.boot:spring-boot-starter-web"
    )

    implementation(
        "org.springframework.boot:spring-boot-starter-data-jpa"
    )

    implementation("org.mapstruct:mapstruct:1.6.3")
    annotationProcessor("org.mapstruct:mapstruct-processor:1.6.3")
    implementation("org.springframework.boot:spring-boot-starter-liquibase")

    implementation(
        "org.springframework.boot:spring-boot-starter-validation"
    )

    implementation(
        "org.springframework.boot:spring-boot-starter-actuator"
    )

    implementation(project(":service-comons"))

    implementation("org.springframework.boot:spring-boot-starter-kafka")

    implementation("org.springframework.cloud:spring-cloud-starter-netflix-eureka-client")

    implementation("org.springframework.boot:spring-boot-starter-restclient")

    compileOnly("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok-mapstruct-binding:0.2.0")

    implementation(
        "org.springframework.boot:spring-boot-starter-oauth2-resource-server"
    )

    developmentOnly("org.springframework.boot:spring-boot-devtools")

    runtimeOnly("org.postgresql:postgresql")

    testImplementation(
        "org.springframework.boot:spring-boot-starter-test"
    )

    tasks.named<org.springframework.boot.gradle.tasks.run.BootRun>("bootRun") {
        // 1. Tell DevTools to pass JVM arguments to the restarted application process
        systemProperty("spring.devtools.restart.javaagent", "false")

        // 2. Apply debug configuration safely
        System.getenv("DEBUG_PORT")?.let { port ->
            val debugArgs = listOf("-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:$port")

            // Use the standard setter method compatible with the BootRun task type
            jvmArgs = debugArgs
        }
    }

}