#include <SPI.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>

// Pin labels printed on the ESP32 board.
namespace DockPins {
  constexpr int8_t D18 = 18;
  constexpr int8_t D23 = 23;
  constexpr int8_t D4 = 4;
  constexpr int8_t D2 = 2;
}

// VCC and BLK to 3V3; GND to GND. USB carries power and PC data.
Adafruit_ST7789 tft(-1, DockPins::D2, DockPins::D4);
static uint16_t pixels[240 * 8];
const uint32_t BAUD = 460800;

uint32_t crc32(const uint8_t* data, size_t size) {
  uint32_t crc = 0xFFFFFFFF;
  while (size--) {
    crc ^= *data++;
    for (int bit = 0; bit < 8; ++bit)
      crc = (crc >> 1) ^ ((crc & 1) ? 0xEDB88320 : 0);
  }
  return ~crc;
}

bool receive(uint8_t* out, size_t size) {
  size_t received = 0;
  uint32_t started = millis();
  while (received < size && millis() - started < 1500) {
    int available = Serial.available();
    if (available > 0) {
      size_t count = min((size_t)available, size - received);
      received += Serial.readBytes(out + received, count);
    } else delay(1);
  }
  return received == size;
}

void setup() {
  Serial.setRxBufferSize(8192);
  Serial.begin(BAUD);
  Serial.setTimeout(100);
  SPI.begin(DockPins::D18, -1, DockPins::D23, -1);
  tft.init(240, 240, SPI_MODE3);
  tft.setSPISpeed(10000000);
  tft.setRotation(2);
  tft.fillScreen(ST77XX_BLACK);
  tft.setTextColor(0xB67B);
  tft.setTextSize(2);
  tft.setCursor(18, 80);
  tft.println("USB SPOTIFY");
  tft.setTextSize(1);
  tft.setCursor(18, 115);
  tft.println("Run START_USB_DOCK.cmd on PC");
}

void loop() {
  static uint8_t matched = 0;
  const char* magic = "SDU1";
  if (!Serial.available()) { delay(1); return; }
  int c = Serial.read();
  if (c == '?') {
    matched = 0;
    Serial.println("USB_DOCK_1");
    return;
  }
  if (c == magic[matched]) ++matched;
  else matched = (c == 'S') ? 1 : 0;
  if (matched != 4) return;
  matched = 0;
  uint8_t header[8];
  if (!receive(header, sizeof(header))) { Serial.println("ERR header"); return; }
  uint16_t y = header[0] | (header[1] << 8);
  uint16_t size = header[2] | (header[3] << 8);
  uint32_t expected = (uint32_t)header[4] | ((uint32_t)header[5] << 8)
                    | ((uint32_t)header[6] << 16) | ((uint32_t)header[7] << 24);
  if (y >= 240 || y % 8 || size != sizeof(pixels)) { Serial.println("ERR size"); return; }
  if (!receive((uint8_t*)pixels, size)) { Serial.println("ERR timeout"); return; }
  if (crc32((uint8_t*)pixels, size) != expected) { Serial.println("ERR crc"); return; }
  tft.drawRGBBitmap(0, y, pixels, 240, 8);
  Serial.printf("OK %u\n", y);
}
