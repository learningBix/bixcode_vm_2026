const formatMessage = require("format-message");
const ArgumentType = require("../../extension-support/argument-type");
const BlockType = require("../../extension-support/block-type");
const ProgramModeType = require("../../extension-support/program-mode-type");

const CommonPeripheralBLE = require("../common/common-ble-peripheral");

/**
 * BLE Device Configuration
 */
const BLE_SERVICE_UUID = "12345678-1234-5678-1234-56789abcdef0"; // BLE Service
const RX_CHARACTERISTIC_UUID = "00005678-0000-1000-8000-00805f9b34fb"; // Write
const TX_CHARACTERISTIC_UUID = "6E400003-B5A3-F393-E0A9-E50E24DCCA9E"; // Notify

const BLE_CONFIG = {
  serviceId: BLE_SERVICE_UUID,
  characteristicId: {
    RX: RX_CHARACTERISTIC_UUID,
    TX: TX_CHARACTERISTIC_UUID,
  },
};

/**
 * Configuration for build & flash (for arduino-cli)
 */
const DEVICE_OPT = {
  type: "esp32",
  fqbn: {
    darwin: "esp8266:esp8266:generic:baud=460800",
    linux: "esp8266:esp8266:generic:baud=460800",
    win32: "esp8266:esp8266:generic:baud=921600",
  },
};

const Pins = {
  GPIO0: "0",
  GPIO1: "1",
  GPIO2: "2",
  GPIO3: "3",
  GPIO4: "4",
  GPIO5: "5",
  GPIO6: "6",
  GPIO7: "7",
  GPIO8: "8",
  GPIO9: "9",
  GPIO10: "10",
  GPIO11: "11",
  GPIO12: "12",
  GPIO13: "13",
  GPIO14: "14",
  GPIO15: "15",
  GPIO16: "16",
  A0: "A0",
};

const Level = {
  High: "1",
  Low: "0",
};

const Mode = {
  Input: "INPUT",
  Output: "OUTPUT",
  InputPullup: "INPUT_PULLUP",
};

/**
 * Manage BLE Communication with ESP32
 */
class ArduinoEsp32BLE extends CommonPeripheralBLE {
  constructor(runtime, deviceId, originalDeviceId) {
    super(runtime, deviceId, originalDeviceId, BLE_CONFIG, DEVICE_OPT);

    // Store last received message
    this._lastReceivedMessage = "";
  }

  /**
   * Handle incoming BLE messages (notifications)
   */
  /**
   * Handle incoming BLE messages (notifications)
   */
  /**
   * Handle incoming BLE messages (notifications)
   */
  onReceiveMessage(callback) {
    if (!this.isConnected()) {
      console.error("BLE device is not connected.");
      return;
    }

    const characteristicId = this.bleConfig.characteristicId.TX;
    console.log("Subscribing to notifications for:", characteristicId);

    this.startNotifications(characteristicId, (data) => {
      if (!data) return;

      // Decode Base64 message
      const decodedMessage = Buffer.from(data, "base64").toString("utf-8");
      console.log("Decoded Sensor Data:", decodedMessage);

      // Store the latest received message
      this._lastReceivedMessage = decodedMessage;

      // Call the provided callback function
      callback(decodedMessage);
    }).catch((error) => {
      console.error("Error enabling notifications:", error);
    });

    // ✅ Trigger `read()` after subscribing to notifications
    setTimeout(() => {
      console.log("Triggering manual read...");
      this.read(); // Call the read() function from `CommonPeripheralBLE`
    }, 2000);
  }

  /**
   * Read last received message (for blocks)
   */
  readValue() {
    console.log("Reading last received value");
    return this._lastReceivedMessage || "No Data";
  }

  /**
   * Set pin mode (INPUT/OUTPUT)
   */
  setPinMode(pin, mode) {
    const message = mode;
    this.sendToRX(message);
  }

  /**
   * Set pin level (HIGH/LOW)
   */
  setPinLevel(pin, level) {
    let message = level === "1" ? "set pin ON" : "set pin OFF";
    this.sendToRX(message);
  }

  /**
   * Send a message to the RX characteristic
   */
  sendToRX(message) {
    this.write(message);
  }
}

/**
 * OpenBlock Blocks for ESP32 BLE Communication
 */
class OpenBlockArduinoEsp32Device {
  get DEVICE_ID() {
    return "ESP32H";
  }

  constructor(runtime, originalDeviceId) {
    this.runtime = runtime;

    // Create ESP32 BLE instance
    this._peripheral = new ArduinoEsp32BLE(
      this.runtime,
      this.DEVICE_ID,
      originalDeviceId
    );

    // Listen for incoming BLE data
    this._peripheral.onReceiveMessage(this.handleIncomingData.bind(this));
  }

  /**
   * Handle incoming BLE data & store it
   */
  handleIncomingData(message) {
    console.log("Received BLE Data:", message);
    this._lastReceivedMessage = message;
  }

  /**
   * OpenBlock extension metadata
   */
  getInfo() {
    return [
      {
        id: "pin",
        name: formatMessage({
          id: "arduinoEsp32BLE.category.pins",
          default: "Pins",
        }),
        color1: "#4C97FF",
        color2: "#3373CC",
        color3: "#3373CC",

        blocks: [
          {
            opcode: "setPinMode",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.setPinMode",
              default: "set pin [PIN] mode [MODE]",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: Pins.GPIO0,
              },
              MODE: {
                type: ArgumentType.STRING,
                menu: "mode",
                defaultValue: Mode.Input,
              },
            },
          },
          {
            opcode: "setPinLevel",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.setPinLevel",
              default: "set pin [PIN] level [LEVEL]",
            }),
            blockType: BlockType.COMMAND,
            arguments: {
              PIN: {
                type: ArgumentType.STRING,
                menu: "pins",
                defaultValue: Pins.GPIO0,
              },
              LEVEL: {
                type: ArgumentType.STRING,
                menu: "level",
                defaultValue: Level.Low,
              },
            },
          },
          {
            opcode: "readValue",
            text: formatMessage({
              id: "arduinoEsp32BLE.pins.readValue",
              default: "read value",
            }),
            blockType: BlockType.REPORTER,
          },
        ],
        menus: {
          pins: { items: Object.keys(Pins).map((pin) => Pins[pin]) },
          mode: { items: Object.keys(Mode).map((mode) => Mode[mode]) },
          level: { items: Object.keys(Level).map((level) => Level[level]) },
        },
      },
    ];
  }

  /**
   * Set pin mode
   */
  setPinMode(args) {
    this._peripheral.setPinMode(args.PIN, args.MODE);
    return Promise.resolve();
  }

  /**
   * Read last received BLE value
   */
  readValue() {
    return this._peripheral.readValue();
  }

  /**
   * Set pin level
   */
  setPinLevel(args) {
    this._peripheral.setPinLevel(args.PIN, args.LEVEL);
    return Promise.resolve();
  }
}

module.exports = OpenBlockArduinoEsp32Device;
