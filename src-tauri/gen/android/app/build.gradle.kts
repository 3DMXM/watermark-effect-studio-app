import java.io.File
import java.util.Properties
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("rust")
}

val tauriProperties = Properties().apply {
    val propFile = file("tauri.properties")
    if (propFile.exists()) {
        propFile.inputStream().use { load(it) }
    }
}

val keystoreProperties = Properties().apply {
    val propFile = rootProject.file("keystore.properties")
    if (propFile.exists()) {
        propFile.inputStream().use { load(it) }
    }
}

fun resolveSigningValue(propKeys: List<String>, envKeys: List<String>): String? {
    for (key in propKeys) {
        val v = keystoreProperties.getProperty(key)?.trim()
        if (!v.isNullOrEmpty()) return v
    }
    for (key in envKeys) {
        val v = System.getenv(key)?.trim()
        if (!v.isNullOrEmpty()) return v
    }
    return null
}

val releaseStorePath = resolveSigningValue(listOf("storeFile"), listOf("ANDROID_KEYSTORE_PATH"))
val releaseKeyAlias = resolveSigningValue(listOf("keyAlias"), listOf("ANDROID_KEY_ALIAS"))
val releaseStorePassword = resolveSigningValue(
    listOf("storePassword", "password"),
    listOf("ANDROID_STORE_PASSWORD", "ANDROID_KEY_PASSWORD")
)
val releaseKeyPassword = resolveSigningValue(
    listOf("keyPassword", "password"),
    listOf("ANDROID_KEY_PASSWORD", "ANDROID_STORE_PASSWORD")
)
val releaseKeystoreFile: File? = releaseStorePath?.let { raw ->
    val candidate = File(raw)
    if (candidate.isAbsolute) candidate else rootProject.file(raw)
}
val hasReleaseSigning = releaseKeystoreFile != null &&
    releaseKeystoreFile.exists() &&
    !releaseKeyAlias.isNullOrEmpty() &&
    !releaseStorePassword.isNullOrEmpty() &&
    !releaseKeyPassword.isNullOrEmpty()

android {
    compileSdk = 37
    namespace = "com.gloscai.watermark"
    defaultConfig {
        manifestPlaceholders["usesCleartextTraffic"] = "false"
        applicationId = "com.gloscai.watermark"
        minSdk = 24
        targetSdk = 37
        versionCode = tauriProperties.getProperty("tauri.android.versionCode", "1").toInt()
        versionName = tauriProperties.getProperty("tauri.android.versionName", "1.0")
    }
    signingConfigs {
        if (hasReleaseSigning) {
            create("release") {
                keyAlias = releaseKeyAlias
                keyPassword = releaseKeyPassword
                storeFile = releaseKeystoreFile
                storePassword = releaseStorePassword
            }
        }
    }
    buildTypes {
        getByName("debug") {
            manifestPlaceholders["usesCleartextTraffic"] = "true"
            isDebuggable = true
            isJniDebuggable = true
            isMinifyEnabled = false
            packaging {
                jniLibs.keepDebugSymbols.add("*/arm64-v8a/*.so")
                jniLibs.keepDebugSymbols.add("*/armeabi-v7a/*.so")
                jniLibs.keepDebugSymbols.add("*/x86/*.so")
                jniLibs.keepDebugSymbols.add("*/x86_64/*.so")
            }
        }
        getByName("release") {
            if (hasReleaseSigning) {
                signingConfig = signingConfigs.getByName("release")
            }
            optimization {
               enable = true
            }
            proguardFiles(
                *fileTree(".") {
                  include("**/*.pro")
                  exclude("build/**")
                }.files.toTypedArray()
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_1_8
        targetCompatibility = JavaVersion.VERSION_1_8
    }
    buildFeatures {
        buildConfig = true
    }
}

kotlin {
    compilerOptions {
        jvmTarget = JvmTarget.JVM_1_8
    }
}

rust {
    rootDirRel = "../../../"
}

dependencies {
    implementation("androidx.webkit:webkit:1.14.0")
    implementation("androidx.appcompat:appcompat:1.7.1")
    implementation("androidx.activity:activity-ktx:1.10.1")
    implementation("com.google.android.material:material:1.12.0")
    implementation("androidx.lifecycle:lifecycle-process:2.10.0")
    testImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test.ext:junit:1.1.4")
    androidTestImplementation("androidx.test.espresso:espresso-core:3.5.0")
}

apply(from = file("tauri.build.gradle.kts"))
