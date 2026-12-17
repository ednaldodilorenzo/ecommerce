plugins {
    id("java")
}

group = "br.com.d2s.ecommerce.commons"
version = "0.0.1-SNAPSHOT"

repositories {
    mavenCentral()
}

dependencies {
    // Provided at runtime by the servlet apps that use the shared web support;
    // kept compileOnly so non-web consumers (identity-worker) don't pull in Spring MVC.
    compileOnly("org.springframework.boot:spring-boot-starter-web")
    compileOnly("org.springframework.boot:spring-boot-autoconfigure")
    compileOnly("org.projectlombok:lombok")
    annotationProcessor("org.projectlombok:lombok")
}

// Library module: produce a plain jar, not an executable Boot jar.
tasks.named("bootJar") { enabled = false }
tasks.named<Jar>("jar") { enabled = true }

tasks.test {
    useJUnitPlatform()
}