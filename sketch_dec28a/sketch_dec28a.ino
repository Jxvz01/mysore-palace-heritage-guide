#include <HTTPClient.h>
#include <WiFi.h>

/* ================= CONFIG ================= */
#define CROWD_LIMIT 10

/* ================= WIFI ================= */
const char *WIFI_SSID = "test";
const char *WIFI_PASS = "qwertyui";

/* ================= SERVER ================= */
const char *SERVER_URL = "http://10.115.191.201:5000/api/crowd/data";
const char *API_KEY = "mysore-palace-esp32-key";
/* ================= LOCATION ================= */
String locationId = "HALL_01";
String locationName = "Kalyana Mantapa";

/* ================= PINS ================= */
#define ENTRY_TRIG 5
#define ENTRY_ECHO 18
#define EXIT_TRIG 17
#define EXIT_ECHO 19

#define LED_GREEN 25
#define LED_RED 27
#define BUZZER 14

/* ================= VARIABLES ================= */
int entryCount = 0;
int exitCount = 0;
int currentCrowd = 0;

unsigned long lastEntryTime = 0;
unsigned long lastExitTime = 0;
unsigned long lastBuzzerTime = 0;

const unsigned long DETECT_DELAY = 250;
const unsigned long BUZZER_INTERVAL = 1000;

/* ================= ULTRASONIC ================= */
long getDistance(int trig, int echo) {
  digitalWrite(trig, LOW);
  delayMicroseconds(2);
  digitalWrite(trig, HIGH);
  delayMicroseconds(10);
  digitalWrite(trig, LOW);

  long duration = pulseIn(echo, HIGH, 25000);
  if (duration == 0)
    return 999;
  return duration * 0.034 / 2;
}

/* ================= WIFI CONNECT ================= */
void connectWiFi() {
  if (WiFi.status() == WL_CONNECTED)
    return;

  Serial.print("📡 Connecting to WiFi");
  WiFi.begin(WIFI_SSID, WIFI_PASS);

  unsigned long start = millis();
  while (WiFi.status() != WL_CONNECTED && millis() - start < 15000) {
    Serial.print(".");
    delay(300);
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println("\n✅ WiFi Connected");
    Serial.print("📍 ESP32 IP: ");
    Serial.println(WiFi.localIP());
  } else {
    Serial.println("\n❌ WiFi Failed");
  }
}

/* ================= SETUP ================= */
void setup() {
  Serial.begin(115200);
  Serial.println("\n=== ESP32 Crowd Monitoring Started ===");

  pinMode(ENTRY_TRIG, OUTPUT);
  pinMode(ENTRY_ECHO, INPUT);
  pinMode(EXIT_TRIG, OUTPUT);
  pinMode(EXIT_ECHO, INPUT);

  pinMode(LED_GREEN, OUTPUT);
  pinMode(LED_RED, OUTPUT);
  pinMode(BUZZER, OUTPUT);

  digitalWrite(LED_GREEN, LOW);
  digitalWrite(LED_RED, LOW);
  digitalWrite(BUZZER, LOW);

  connectWiFi();
}

/* ================= LOOP ================= */
void loop() {
  connectWiFi();

  unsigned long now = millis();

  long entryDist = getDistance(ENTRY_TRIG, ENTRY_ECHO);
  long exitDist = getDistance(EXIT_TRIG, EXIT_ECHO);

  /* -------- ENTRY -------- */
  if (entryDist < 15 && (now - lastEntryTime > DETECT_DELAY)) {
    entryCount++;
    lastEntryTime = now;
    Serial.println("➡️ ENTRY detected");
  }

  /* -------- EXIT -------- */
  if (exitDist < 15 && currentCrowd > 0 &&
      (now - lastExitTime > DETECT_DELAY)) {
    exitCount++;
    lastExitTime = now;
    Serial.println("⬅️ EXIT detected");
  }

  currentCrowd = entryCount - exitCount;
  if (currentCrowd < 0)
    currentCrowd = 0;

  Serial.print("👥 Current Crowd: ");
  Serial.println(currentCrowd);

  /* ================= LED + BUZZER ================= */
  if (currentCrowd <= CROWD_LIMIT) {
    digitalWrite(LED_GREEN, HIGH);
    digitalWrite(LED_RED, LOW);
    digitalWrite(BUZZER, LOW);
  } else {
    digitalWrite(LED_GREEN, LOW);
    digitalWrite(LED_RED, HIGH);

    if (now - lastBuzzerTime >= BUZZER_INTERVAL) {
      digitalWrite(BUZZER, HIGH);
      delay(120);
      digitalWrite(BUZZER, LOW);
      lastBuzzerTime = now;
    }
  }

  /* ================= SEND DATA ================= */
  if (WiFi.status() == WL_CONNECTED) {
    WiFiClient client;
    HTTPClient http;

    Serial.println("🚀 Sending data to:");
    Serial.println(SERVER_URL);

    http.begin(client, SERVER_URL);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("x-api-key", API_KEY);

    String payload = "{";
    payload += "\"locationId\":\"" + locationId + "\",";
    payload += "\"locationName\":\"" + locationName + "\",";
    payload += "\"entry\":" + String(entryCount) + ",";
    payload += "\"exit\":" + String(exitCount) + ",";
    payload += "\"currentCrowd\":" + String(currentCrowd);
    payload += "}";

    Serial.println("📦 Payload:");
    Serial.println(payload);

    int httpCode = http.POST(payload);

    Serial.print("📨 HTTP Response Code: ");
    Serial.println(httpCode);

    if (httpCode <= 0) {
      Serial.print("❌ HTTP Error: ");
      Serial.println(http.errorToString(httpCode));
    } else {
      Serial.println("✅ Data sent successfully");
    }

    http.end();
  } else {
    Serial.println("⚠️ WiFi not connected, data not sent");
  }

  delay(200); // safe loop delay
}
