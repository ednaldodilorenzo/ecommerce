import org.springframework.boot.gradle.tasks.bundling.BootJar


tasks.named<BootJar>("bootJar") {
    archiveFileName.set("api-gateway.jar")
}

val springCloudVersion = providers.gradleProperty("springCloudVersion").get()

dependencyManagement {
    imports {
        mavenBom(
            "org.springframework.cloud:spring-cloud-dependencies:$springCloudVersion"
        )
    }
}

dependencies {
    developmentOnly("org.springframework.boot:spring-boot-devtools")

    implementation(
        "org.springframework.cloud:" + "spring-cloud-starter-gateway-server-webflux"
    )

    implementation(
        "org.springframework.boot:spring-boot-starter-actuator"
    )

//    implementation(
//        "org.springframework.boot:spring-boot-starter-oauth2-resource-server"
//    )

    testImplementation(
        "org.springframework.boot:spring-boot-starter-test"
    )
    implementation("org.springframework.cloud:spring-cloud-starter-netflix-eureka-client")
    implementation("org.springframework.cloud:spring-cloud-starter-loadbalancer")
}